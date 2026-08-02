import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Check, FileText, Sparkles, Upload } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, MagneticButton, Pill, Reveal, EASE } from "@/components/site/primitives";
import { analyzeResume, type CheckResult, type TargetRole } from "@/lib/resume-check";

export const Route = createFileRoute("/resume-check")({
  head: () => ({
    meta: [
      { title: "Free Resume Check & ATS Score | Navyan" },
      {
        name: "description",
        content:
          "Paste or upload your resume and get an instant ATS-style score with section checks, keyword gaps and clear fixes before you apply.",
      },
      { property: "og:title", content: "Free Resume Check & ATS Score | Navyan" },
      { property: "og:description", content: "Instant resume score, keyword gaps and fixes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumeCheckPage,
});

function ScoreRing({ score }: { score: number }) {
  const r = 66;
  const c = 2 * Math.PI * r;
  const tone = score >= 75 ? "var(--success)" : score >= 50 ? "var(--accent)" : "var(--destructive)";
  return (
    <div className="relative grid h-44 w-44 place-items-center">
      <svg className="h-44 w-44 -rotate-90" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
        <motion.circle
          cx="80"
          cy="80"
          r={r}
          fill="none"
          stroke={tone}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * score) / 100 }}
          transition={{ duration: 1.1, ease: EASE }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="font-display text-4xl font-bold">{score}</p>
        <p className="text-[12px] tracking-[0.16em] text-muted-foreground uppercase">score</p>
      </div>
    </div>
  );
}

function ResumeCheckPage() {
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [role, setRole] = useState<TargetRole>("general");

  const onFile = async (file?: File) => {
    if (!file) return;
    setFileName(file.name);
    const isText = /\.(txt|md|csv|json)$/i.test(file.name) || file.type.startsWith("text/");
    if (isText) {
      setText(await file.text());
      setNote(null);
      return;
    }
    if (file.name.toLowerCase().endsWith(".pdf")) {
      setText("");
      setNote("Extracting text from your PDF using client-side parser...");
      try {
        if (!(window as any).pdfjsLib) {
          await new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js";
            script.onload = () => {
              (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc =
                "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js";
              resolve(null);
            };
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }
        const ab = await file.arrayBuffer();
        const pdf = await (window as any).pdfjsLib.getDocument({ data: ab }).promise;
        let extText = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          extText += content.items.map((item: any) => item.str).join(" ") + "\n";
        }
        
        if (extText.trim().split(/\s+/).length > 20) {
           setText(extText.trim());
           setNote("Text successfully extracted from PDF! Review or edit it below before running the scan.");
        } else {
           setNote("Could not fully read the text from this PDF (it might be an image). Please paste it manually.");
        }
      } catch (err) {
        setNote("Failed to extract PDF automatically. Please paste your resume text manually.");
      }
      return;
    }

    setText("");
    setNote("For DOCX or other formats, please paste your resume text below to run the ATS scan.");
  };

  const run = () => {
    if (text.trim().split(/\s+/).length < 30) {
      setNote("Please add at least a few lines of your resume to get an accurate score.");
      return;
    }
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(analyzeResume(text, role));
      setLoading(false);
    }, 900);
  };

  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-50" />
          <span className="aurora-orb left-[8%] top-[-10%] h-72 w-72 bg-primary/25" />
          <span
            className="aurora-orb right-[6%] top-[10%] h-64 w-64 bg-accent/25"
            style={{ animationDelay: "-8s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal className="max-w-3xl">
            <Pill>
              <Sparkles size={13} /> Free resume check
            </Pill>
            <h1 className="mt-5 text-[clamp(2.2rem,5vw,3.25rem)] font-bold">
              Score your resume <span className="text-shimmer">before recruiters do.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
              Upload or paste your resume and get an instant ATS-style breakdown — missing sections,
              keyword gaps, weak bullets, and the exact fixes to make before you apply.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="card-surface gradient-ring p-6 sm:p-8">
              <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-bg-subtle px-6 py-10 text-center transition-colors hover:border-primary/50">
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.doc,.docx"
                  className="hidden"
                  onChange={(e) => onFile(e.target.files?.[0])}
                  onClick={(e) => ((e.target as HTMLInputElement).value = "")}
                />
                <span className="icon-glow mb-4 transition-transform duration-300 group-hover:-translate-y-1">
                  <Upload size={19} />
                </span>
                <span className="text-[15px] font-medium">
                  {fileName ?? "Upload your resume (PDF, DOCX or TXT)"}
                </span>
                <span className="mt-1 text-[13px] text-muted-foreground">
                  Nothing is uploaded to a server — the check runs in your browser.
                </span>
              </label>

              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Target Role
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(["general", "software", "data", "design", "product", "marketing"] as TargetRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium capitalize transition-colors ${
                        role === r
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                Or paste resume text
              </p>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={10}
                placeholder="Paste your full resume here — summary, education, skills, projects, experience…"
                className="mt-3 w-full resize-y rounded-2xl border border-border bg-card p-4 text-[15px] leading-relaxed outline-none transition-shadow focus:shadow-[0_0_0_4px_var(--primary-soft)]"
              />

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <MagneticButton onClick={run} className="min-w-44">
                  {loading ? "Analyzing…" : "Check my resume"} <Sparkles size={15} />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  onClick={() => {
                    setText("");
                    setResult(null);
                    setFileName(null);
                    setNote(null);
                  }}
                >
                  Clear
                </MagneticButton>
                <span className="text-[13px] text-muted-foreground">
                  {text.trim() ? `${text.trim().split(/\s+/).length} words` : "No text yet"}
                </span>
              </div>

              {note ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent-soft p-3 text-[13.5px] text-accent">
                  <AlertTriangle size={15} className="mt-0.5 shrink-0" /> {note}
                </p>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-surface flex h-full flex-col p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="m-auto text-center"
                  >
                    <span className="icon-glow mx-auto spin-slow">
                      <Sparkles size={18} />
                    </span>
                    <p className="mt-4 text-[15px] text-muted-foreground">Scanning your resume…</p>
                  </motion.div>
                ) : result ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <div className="flex flex-col items-center">
                      <ScoreRing score={result.score} />
                      <p className="mt-3 text-center text-[15px] text-muted-foreground">
                        {result.score >= 75
                          ? "Strong resume — polish the details and start applying."
                          : result.score >= 50
                            ? "Decent base. A few fixes will lift it fast."
                            : "Needs work — follow the fixes below step by step."}
                      </p>
                    </div>

                    <p className="mt-7 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                      Sections
                    </p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {result.sections.map((s) => (
                        <li key={s.label} className="flex items-center gap-2 text-[14px]">
                          <span
                            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${s.ok ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive"}`}
                          >
                            {s.ok ? <Check size={12} /> : <AlertTriangle size={11} />}
                          </span>
                          {s.label}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-7 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                      Keyword coverage
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {result.keywords.map((k) => (
                        <span
                          key={k.label}
                          className={`rounded-full border px-2.5 py-1 text-[12.5px] capitalize ${
                            k.found
                              ? "border-primary/25 bg-primary-soft text-primary"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {k.label}
                        </span>
                      ))}
                    </div>

                    {result.fixes.length ? (
                      <>
                        <p className="mt-7 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                          Top fixes
                        </p>
                        <ul className="mt-3 space-y-2">
                          {result.fixes.slice(0, 6).map((f) => (
                            <li key={f} className="flex gap-2 text-[14.5px] leading-relaxed">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="m-auto max-w-xs text-center"
                  >
                    <span className="icon-glow mx-auto float-slow">
                      <FileText size={19} />
                    </span>
                    <p className="mt-4 text-[15px] font-medium">Your report appears here</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      We check 7 sections, ATS keywords, action verbs, measurable impact and length.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </PageShell>
  );
}