import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { BadgeCheck, ChevronDown, MapPin, Search, X, BriefcaseBusiness } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, EASE, MagneticButton, Pill, Reveal } from "@/components/site/primitives";
import { jobs } from "@/lib/site-data";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs Board — Navyan" },
      {
        name: "description",
        content:
          "Internal Navyan openings and verified external company jobs. Filter by role, field, location and work style.",
      },
      { property: "og:title", content: "Jobs Board — Navyan" },
      { property: "og:description", content: "Internal and external openings for students and freshers." },
    ],
  }),
  component: JobsPage,
});

const fields = ["All", "Engineering", "Data", "Sales", "Marketing"];

function JobsPage() {
  const [field, setField] = useState("All");
  const [query, setQuery] = useState("");
  const [chips, setChips] = useState<string[]>(["Remote friendly", "Freshers welcome"]);

  const list = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (field === "All" || j.field === field) &&
          (j.title + j.company).toLowerCase().includes(query.toLowerCase()),
      ),
    [field, query],
  );

  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-45" />
          <span className="aurora-orb left-[15%] top-[-8%] h-72 w-72 bg-accent/25" />
          <span
            className="aurora-orb right-[10%] top-[14%] h-64 w-64 bg-primary/25"
            style={{ animationDelay: "-9s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal>
            <Pill>Jobs board</Pill>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.25rem)] font-bold">
              Internal openings and verified <span className="text-shimmer">company jobs</span>
            </h1>
          </Reveal>
        </Container>
      </section>

      <Container>
        <div className="grid gap-8 pb-8 lg:grid-cols-[280px_1fr]">
          <Reveal>
            <div className="card-surface card-lift overflow-visible bg-card sticky top-28 p-6 rounded-2xl border border-border/40">
              <div className="group flex items-center gap-3 rounded-xl border-2 border-border/60 bg-bg-subtle/30 px-4 py-3 transition-all focus-within:border-primary/50 focus-within:bg-bg-subtle/60 focus-within:shadow-[0_0_20px_var(--primary-soft)] hover:border-border">
                <Search size={18} className="text-muted-foreground transition-colors group-focus-within:text-primary" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search jobs..."
                  className="w-full bg-transparent text-[15px] font-medium tracking-wide outline-none placeholder:font-normal placeholder:tracking-normal"
                />
              </div>

              <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                Field
              </p>
              <div className="mt-3 space-y-1.5">
                {fields.map((f) => (
                  <button
                    key={f}
                    onClick={() => setField(f)}
                    className={
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[14.5px] transition-colors " +
                      (field === f ? "bg-primary-soft text-primary" : "text-muted-foreground hover:bg-secondary")
                    }
                  >
                    {f}
                    <motion.span animate={{ rotate: field === f ? -90 : 0 }}>
                      <ChevronDown size={15} />
                    </motion.span>
                  </button>
                ))}
              </div>

              {chips.length ? (
                <>
                  <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Active filters
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {chips.map((c) => (
                      <motion.button
                        key={c}
                        layout
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setChips((p) => p.filter((x) => x !== c))}
                        className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary-soft px-3 py-1.5 text-[12.5px] text-primary"
                      >
                        {c} <X size={12} />
                      </motion.button>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </Reveal>

          <div className="space-y-4">
            {list.map((j, i) => (
              <motion.div
                key={j.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
                className="card-surface overflow-visible bg-card card-lift relative p-6 sm:p-7 rounded-2xl border border-border/40 group"
              >
                {/* Subtle side glow effect on hover */}
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary/60 to-accent/60 opacity-0 transition-opacity duration-300 rounded-l-2xl group-hover:opacity-100" />
                {j.internal ? (
                  <span className="absolute top-0 right-0 rounded-bl-2xl border-b border-l border-primary/25 bg-primary-soft px-3 py-1.5 text-[11px] font-semibold tracking-wide text-primary">
                    Navyan internal
                  </span>
                ) : null}

                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="hidden sm:grid h-[52px] w-[52px] shrink-0 place-items-center rounded-xl bg-bg-subtle border border-border/50 text-[19px] font-bold text-muted-foreground shadow-sm transition-colors group-hover:border-primary/40 group-hover:text-primary">
                    {j.company[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-[19px] font-bold text-foreground transition-colors group-hover:text-primary">
                            {j.title}
                          </h2>
                          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                            <BadgeCheck size={13} /> Verified
                          </span>
                        </div>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-muted-foreground">
                          <span className="font-medium text-foreground/80">{j.company}</span>
                          <span className="flex items-center gap-1.5">
                            <MapPin size={13} /> {j.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <BriefcaseBusiness size={13} /> {j.type}
                          </span>
                        </p>
                      </div>
                      
                      <div className="hidden md:block shrink-0">
                        <MagneticButton variant="primary" className="!py-2 !px-5 text-[13.5px]">
                          Apply now
                        </MagneticButton>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {j.tags.map((t, ti) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 + ti * 0.07 }}
                        >
                          <Pill className="!text-[12px] !py-1 !px-3 font-medium tracking-wide bg-bg-subtle/50 border-border/40 hover:bg-bg-subtle">{t}</Pill>
                        </motion.span>
                      ))}
                    </div>

                    <div className="mt-5 md:hidden">
                      <MagneticButton variant="primary" className="w-full justify-center">
                        Apply now
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {!list.length ? (
              <p className="card-surface p-8 text-center text-muted-foreground">No jobs match that filter yet.</p>
            ) : null}
          </div>
        </div>
      </Container>
    </PageShell>
  );
}