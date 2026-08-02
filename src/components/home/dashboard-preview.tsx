import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Award, Check } from "lucide-react";
import { Container, EASE, Pill, Reveal } from "@/components/site/primitives";

const tasks = [
  "Onboarding + roadmap unlocked",
  "Task 1 — dataset cleaning submitted",
  "Task 2 — dashboard review passed",
  "Final project graded",
];

export function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const pct = 86;
  const circumference = 2 * Math.PI * 52;

  return (
    <section className="py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <Pill>Student workspace</Pill>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.5rem)] font-bold">
              Your whole internship, visible in one dashboard.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Applications, offer letters, task submissions, performance score and verified
              certificates all live in the same account — no spreadsheets, no email chasing.
            </p>
            <ul className="mt-8 space-y-3">
              {["Live application status", "Task-by-task performance score", "Instant certificate verification"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-soft text-primary">
                      <Check size={13} />
                    </span>
                    {t}
                  </li>
                ),
              )}
            </ul>
          </Reveal>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="card-surface overflow-hidden"
            >
              <div className="flex items-center gap-2 border-b border-border bg-bg-subtle px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                <span className="mx-auto rounded-full border border-border bg-card px-4 py-1 text-[12px] text-muted-foreground">
                  navyan.app/dashboard
                </span>
              </div>

              <div className="grid gap-5 p-6 sm:grid-cols-[auto_1fr]">
                <div className="relative grid place-items-center">
                  <svg width="128" height="128" className="-rotate-90">
                    <circle cx="64" cy="64" r="52" strokeWidth="10" fill="none" stroke="var(--border)" />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="52"
                      strokeWidth="10"
                      fill="none"
                      stroke="var(--primary)"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={inView ? { strokeDashoffset: circumference * (1 - pct / 100) } : {}}
                      transition={{ duration: 1.4, ease: EASE }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="font-display text-2xl font-bold">{pct}%</p>
                    <p className="text-[11px] tracking-wide text-muted-foreground uppercase">Progress</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {tasks.map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, x: 16 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.18, duration: 0.45, ease: EASE }}
                      className="flex items-center gap-3 rounded-xl border border-border bg-bg-subtle px-3.5 py-2.5"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.18, type: "spring", stiffness: 400, damping: 14 }}
                        className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success"
                      >
                        <Check size={12} />
                      </motion.span>
                      <span className="text-[13.5px]">{t}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.3, duration: 0.5, ease: EASE }}
                className="mx-6 mb-6 flex items-center gap-4 rounded-2xl border border-accent/25 bg-accent-soft p-4"
              >
                <motion.span
                  animate={inView ? { scale: [0.6, 1.2, 1], rotate: [0, -8, 0] } : {}}
                  transition={{ delay: 1.4, duration: 0.7, ease: EASE }}
                  className="icon-glow-accent shrink-0"
                >
                  <Award size={19} />
                </motion.span>
                <div>
                  <p className="text-[14.5px] font-semibold">Certificate unlocked</p>
                  <p className="text-[13px] text-muted-foreground">
                    Verified credential ID NVY-2026-8841 ready to share
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}