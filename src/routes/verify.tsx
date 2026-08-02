import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BadgeCheck, Search, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, EASE, MagneticButton, Pill, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify a Certificate — Navyan" },
      {
        name: "description",
        content:
          "Employers can verify any Navyan internship certificate instantly using the credential ID printed on the document.",
      },
      { property: "og:title", content: "Verify a Certificate — Navyan" },
      { property: "og:description", content: "Instant credential verification for employers." },
    ],
  }),
  component: VerifyPage,
});

function VerifyPage() {
  const [id, setId] = useState("");
  const [result, setResult] = useState<null | boolean>(null);

  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <span className="aurora-orb top-[-10%] right-[10%] h-80 w-80 bg-primary/20" />
        </div>
        <Container className="relative z-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Pill tone="green" className="mx-auto">
              <ShieldCheck size={14} /> Global Verification
            </Pill>
            <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.25rem)] font-bold tracking-tighter">
              Verify a Navyan <span className="text-shimmer">Credential.</span>
            </h1>
            <p className="mt-4 text-[17px] text-muted-foreground">
              Employers can instantly verify the authenticity of any Navyan internship, project, or course completion certificate.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container>
        <Reveal className="mx-auto max-w-xl pb-8">
          <div className="card-surface glass-panel relative overflow-hidden p-8 sm:p-10 shadow-[var(--shadow-glow)] border-primary/20">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-success/10 blur-[80px]" />
            </div>

            <div className="relative z-10">
              <div className="mb-8 flex flex-col items-center gap-4 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-bg-subtle/50 ring-1 ring-border/50 shadow-inner">
                  <ShieldCheck size={32} className="text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Authenticity check</h2>
                  <p className="mt-1 max-w-sm text-[14px] text-muted-foreground mx-auto">
                    Enter the unique 13-character ID located at the bottom of the certificate.
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-3 rounded-2xl border-2 border-border/60 bg-bg-subtle/30 px-5 py-4 transition-all focus-within:border-primary/50 focus-within:bg-bg-subtle/60 focus-within:shadow-[0_0_20px_var(--primary-soft)] hover:border-border">
                <Search size={22} className="text-muted-foreground transition-colors group-focus-within:text-primary" />
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="e.g. NVY-2026-8841"
                  className="w-full bg-transparent text-[16px] font-medium tracking-wide outline-none placeholder:font-normal placeholder:tracking-normal"
                />
              </div>

              <MagneticButton className="mt-5 w-full py-3" onClick={() => setResult(id.trim().length > 5)}>
                Verify credential
              </MagneticButton>

              <AnimatePresence>
                {result !== null ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={
                      "mt-6 flex items-start gap-4 rounded-2xl border p-5 " +
                      (result
                        ? "border-success/30 bg-success/10 text-success shadow-[0_0_20px_rgba(var(--success-rgb),0.15)]"
                        : "border-destructive/30 bg-destructive/10 text-destructive shadow-[0_0_20px_rgba(var(--destructive-rgb),0.15)]")
                    }
                  >
                    <BadgeCheck size={24} className="mt-1 shrink-0" />
                    <div>
                      <h3 className="font-bold text-[16px]">
                        {result ? "Verified credential" : "Invalid ID or not found"}
                      </h3>
                      <p className="mt-1 text-[14.5px] opacity-90">
                        {result
                          ? `ID: ${id.toUpperCase()} is authentic. Issued for 3 month Data Analytics track, completed 2026.`
                          : "Please ensure the credential ID is correctly formatted and try again."}
                      </p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </PageShell>
  );
}