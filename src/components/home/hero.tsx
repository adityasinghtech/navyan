import { AnimatePresence, motion, useMotionValue, useMotionTemplate } from "motion/react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Code2,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Container, CountUp, EASE, GlowIcon, MagneticButton, Pill, TiltCard } from "@/components/site/primitives";

const steps = [
  "Application submitted",
  "Under review by Navyan",
  "Internship started with tasks",
  "Performance tracked, certificate unlocked",
];

const line1 = "Start your internship".split(" ");
const phrases = ["journey today", "career tomorrow", "future right now"];

const domains = [
  "Data Analytics",
  "UI/UX Design",
  "Android Development",
  "Web Development",
  "AI & ML",
  "Cyber Security",
  "Cloud & DevOps",
  "Digital Marketing",
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), 1400);
    const id2 = setInterval(() => setPhraseIdx((a) => (a + 1) % phrases.length), 3500);
    return () => {
      clearInterval(id);
      clearInterval(id2);
    };
  }, []);

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="mesh-bg relative overflow-hidden pt-14 pb-20 lg:pt-20"
    >
      {/* interactive spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 lg:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(750px circle at ${mouseX}px ${mouseY}px, color-mix(in oklab, var(--primary) 10%, transparent), transparent 70%)`,
        }}
      />

      {/* animated graphic background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-45" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div
          className="aurora-orb -top-32 -left-24 h-[440px] w-[440px] opacity-70"
          style={{ background: "radial-gradient(circle, var(--primary) 0%, transparent 65%)", opacity: 0.4 }}
        />
        <div
          className="aurora-orb top-10 right-[-8rem] h-[460px] w-[460px]"
          style={{
            background: "radial-gradient(circle, var(--accent) 0%, transparent 65%)",
            opacity: 0.34,
            animationDelay: "-8s",
          }}
        />
        <div
          className="aurora-orb bottom-[-10rem] left-1/3 h-[420px] w-[420px]"
          style={{
            background: "radial-gradient(circle, var(--primary) 0%, transparent 65%)",
            opacity: 0.28,
            animationDelay: "-15s",
          }}
        />

        {/* Floating tech elements */}
        <motion.div 
          animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-2%] md:left-[2%] top-[20%] hidden h-20 w-20 rounded-2xl border border-primary/20 bg-primary/5 shadow-2xl backdrop-blur-xl lg:grid place-items-center opacity-60"
        >
          <Code2 size={28} className="text-primary/60" />
        </motion.div>

        <motion.div 
          animate={{ y: [0, 40, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[46%] top-[5%] hidden h-16 w-16 rounded-full border border-accent/20 bg-accent/5 shadow-2xl backdrop-blur-xl lg:grid place-items-center opacity-60"
        >
          <Sparkles size={20} className="text-accent/60" />
        </motion.div>
      </div>

      <Container className="relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Pill>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Internship &amp; Skill Development Platform
          </Pill>

          <h1 className="mt-6 text-[clamp(2.6rem,6vw,4.15rem)] font-bold tracking-tighter">
            <span className="block">
              {line1.map((w, i) => (
                <motion.span
                  key={w + i}
                  initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.06 * i, duration: 0.65, ease: EASE }}
                  className="mr-[0.26em] inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <div className="relative overflow-hidden h-[1.25em]">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={phraseIdx}
                  initial={{ y: "100%", opacity: 0, rotateX: -90 }}
                  animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                  exit={{ y: "-100%", opacity: 0, rotateX: 90 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="text-shimmer block origin-bottom"
                >
                  {phrases[phraseIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
            className="mt-6 max-w-xl text-[18px] leading-relaxed text-muted-foreground"
          >
            4 weeks free plus 3 &amp; 6 month paid internships. Apply, get reviewed, start working,
            and track every stage in one verified student account.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to="/internships">
              <MagneticButton>
                Apply now <ArrowRight size={17} />
              </MagneticButton>
            </Link>
            <MagneticButton variant="secondary">
              <PlayCircle size={17} /> Watch how it works
            </MagneticButton>
          </motion.div>

          <div className="mt-12 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { label: "Open internships", value: 24, suffix: "+", icon: Sparkles },
              { label: "Students tracked", value: 4200, suffix: "+", icon: Users },
              { label: "Certificates issued", value: 1860, suffix: "", icon: Award },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + i * 0.08, duration: 0.5, ease: EASE }}
                className="card-surface card-lift gradient-ring relative overflow-hidden px-4 py-4"
              >
                <span className="dot-field pointer-events-none absolute -right-3 -bottom-3 h-16 w-16 opacity-40" />
                <s.icon size={15} className="text-primary" />
                <p className="mt-2 text-[10.5px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  {s.label}
                </p>
                <p className="mt-1 font-display text-2xl font-bold">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.6 }}
            className="mt-7 flex items-center gap-3 text-[13px] text-muted-foreground"
          >
            <span className="flex -space-x-2">
              {["bg-primary", "bg-accent", "bg-success"].map((c) => (
                <span
                  key={c}
                  className={`h-7 w-7 rounded-full border-2 border-background ${c} opacity-85`}
                />
              ))}
            </span>
            <span className="flex items-center gap-1 text-accent">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={13} fill="currentColor" />
              ))}
            </span>
            <span>Trusted by 4,200+ students</span>
          </motion.div>
        </div>

        {/* Live preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative"
        >
          <div
            aria-hidden
            className="spin-slow pointer-events-none absolute -inset-10 -z-10 rounded-full opacity-30 blur-2xl"
            style={{
              background:
                "conic-gradient(from 0deg, var(--primary), transparent 30%, var(--accent), transparent 70%, var(--primary))",
            }}
          />

          {/* floating graphic chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.5, ease: EASE }}
            className="float-slow glass-panel absolute -top-6 -left-6 z-10 hidden items-center gap-2 px-3.5 py-2.5 sm:flex"
          >
            <span className="icon-glow !h-8 !w-8">
              <ShieldCheck size={14} />
            </span>
            <span className="text-[12.5px] font-semibold">Verified certificate</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.05, duration: 0.5, ease: EASE }}
            style={{ animationDelay: "-3s" }}
            className="float-slow glass-panel absolute -right-4 -bottom-6 z-10 hidden items-center gap-2 px-3.5 py-2.5 sm:flex"
          >
            <span className="icon-glow-accent !h-8 !w-8">
              <Award size={14} />
            </span>
            <span className="text-[12.5px] font-semibold">86% avg. performance</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <TiltCard className="glass-panel gradient-ring relative p-6 lg:p-8 !overflow-visible">
              <div className="flex items-start justify-between gap-4">
                <Pill>Student + laptop workflow</Pill>
                <GlowIcon>
                  <Code2 size={18} />
                </GlowIcon>
              </div>

              <h2 className="mt-6 text-[26px] font-bold">
                Clear steps, real mentorship, and visible progress.
              </h2>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Users, title: "Student-ready flow", sub: "Simple apply experience" },
                  { icon: Wallet, title: "Free + paid tracks", sub: "4 weeks, 3 & 6 months", accent: true },
                ].map((f) => (
                  <div key={f.title} className="flex items-center gap-3 rounded-2xl border border-border bg-bg-subtle p-3.5">
                    <GlowIcon tone={f.accent ? "orange" : "blue"} className="!h-10 !w-10 shrink-0">
                      <f.icon size={17} />
                    </GlowIcon>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold">{f.title}</p>
                      <p className="truncate text-[12.5px] text-muted-foreground">{f.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-border bg-bg-subtle p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Live workflow preview
                  </p>
                  <Pill tone="green" className="!py-1 !text-[11px]">
                    <Sparkles size={12} /> Active
                  </Pill>
                </div>

                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{ width: `${(Math.min(active, steps.length) / steps.length) * 100}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </div>

                <div className="mt-4 space-y-2.5">
                  {steps.map((s, i) => {
                    const done = i < active;
                    return (
                      <motion.div
                        key={s}
                        animate={{
                          backgroundColor: done ? "var(--primary-soft)" : "var(--card)",
                          borderColor: done ? "color-mix(in oklab, var(--primary) 30%, transparent)" : "var(--border)",
                        }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center gap-3 rounded-xl border px-3.5 py-3"
                      >
                        <motion.span
                          animate={done ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                          transition={{ duration: 0.4 }}
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-bold"
                          style={{ color: "var(--primary)" }}
                        >
                          {done ? <BadgeCheck size={16} /> : i + 1}
                        </motion.span>
                        <span className="text-[14px] font-medium">{s}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </Container>

      {/* domain marquee */}
      <div className="fade-x relative mt-14 overflow-hidden border-y border-border bg-bg-subtle/60 py-4">
        <div className="marquee-track gap-3">
          {[...domains, ...domains].map((d, i) => (
            <span
              key={d + i}
              className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {d}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}