import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  FileText,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Container,
  EASE,
  GlowIcon,
  MagneticButton,
  Pill,
  Reveal,
  SectionHeading,
  TiltCard,
  staggerChild,
  staggerParent,
} from "@/components/site/primitives";
import { faqs, services } from "@/lib/site-data";

/* ---------------- How it works ---------------- */

const steps = [
  { icon: FileText, title: "Apply online", text: "Choose your duration, submit your application, enter the review flow." },
  { icon: ShieldCheck, title: "Get selected", text: "Our team reviews and moves selected students into the next stage." },
  { icon: Rocket, title: "Start internship", text: "Access your task flow, learning path and guided execution." },
  { icon: Sparkles, title: "Track & earn", text: "Complete tasks, unlock certificates and qualify for rewards." },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24">
      <div
        aria-hidden
        className="aurora-orb pointer-events-none top-20 right-[-6rem] h-[380px] w-[380px]"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 65%)", opacity: 0.14 }}
      />
      <Container>
        <SectionHeading
          eyebrow="How Navyan works"
          title="A simple 4-step internship flow."
          subtitle="Students instantly understand what Navyan is, what they need to do, and how to apply."
        />

        <div className="relative mt-14">
          <motion.svg
            className="pointer-events-none absolute top-[42px] right-[13%] left-[13%] -z-10 hidden h-2 lg:block"
            viewBox="0 0 1000 2"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="1"
              x2="1000"
              y2="1"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeDasharray="6 8"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: EASE }}
            />
          </motion.svg>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s, i) => (
              <motion.div key={s.title} variants={staggerChild}>
                <TiltCard className="magic-border group relative h-full overflow-visible rounded-2xl bg-card p-6">
                  <span className="dot-field pointer-events-none absolute -top-4 -right-4 h-24 w-24 opacity-30 transition-opacity duration-300 group-hover:opacity-60" />
                  <div className="flex items-center justify-between">
                    <span className="relative">
                      <span className="pulse-ring absolute inset-0 rounded-full bg-primary/25" />
                      <GlowIcon className="relative">
                        <s.icon size={19} />
                      </GlowIcon>
                    </span>
                    <span className="text-gradient font-display text-[13px] font-bold tracking-[0.18em] uppercase">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
                  <span className="mt-5 block h-1 w-10 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-20" />
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Programs ---------------- */

const programs = [
  {
    name: "4 Weeks",
    price: "Free",
    tag: "free" as const,
    desc: "Basic learning, task execution and verified certificate support.",
    features: ["Basic learning roadmap", "Structured tasks", "Completion certificate"],
  },
  {
    name: "3 Months",
    price: "₹1,499",
    tag: "paid" as const,
    popular: true,
    desc: "Live classes, coordinator support and stronger real-world execution.",
    features: ["Live classes and support", "Coordinator-led flow", "Real work exposure"],
  },
  {
    name: "6 Months",
    price: "₹2,499",
    tag: "paid" as const,
    desc: "Advanced projects, deeper mentorship and stronger reward eligibility.",
    features: ["Advanced project work", "Longer mentorship cycle", "Rewards and recognition"],
  },
];

export function Programs() {
  return (
    <section className="bg-bg-subtle py-24">
      <Container>
        <SectionHeading
          eyebrow="Internship programs"
          title="Programs for different levels of commitment."
          subtitle="Start with a free program or move into paid tracks for deeper support and bigger outcomes."
        />

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={
                  "glass-panel overflow-visible relative h-full p-8 rounded-2xl transition-all duration-300 border-0 " +
                  (p.popular 
                   ? "magic-border bg-card shadow-2xl lg:scale-[1.04]" 
                   : "card-lift bg-card/60 ring-1 ring-border/40 hover:bg-card hover:ring-border/60 shadow-md")
                }
              >
                {p.popular ? (
                  <div className="absolute -top-[14px] left-0 right-0 flex justify-center z-10">
                    <span className="rounded-full border border-primary/30 bg-primary px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] text-primary-foreground uppercase shadow-[0_0_15px_var(--primary-soft)]">
                      Most popular
                    </span>
                  </div>
                ) : null}
                <div className="flex items-start justify-between relative z-10">
                  <GlowIcon tone={p.tag === "paid" ? "orange" : "blue"}>
                    <BriefcaseBusiness size={19} />
                  </GlowIcon>
                  <Pill tone={p.tag === "paid" ? "orange" : "green"} className="!py-1 !text-[11px] font-bold tracking-[0.15em] uppercase">
                    {p.tag}
                  </Pill>
                </div>
                <h3 className="mt-6 text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 font-display text-3xl font-bold text-primary">{p.price}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.desc}</p>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f, fi) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + fi * 0.1, duration: 0.4, ease: EASE }}
                      className="flex items-center gap-3 text-[15px]"
                    >
                      <span className="grid h-5.5 w-5.5 place-items-center rounded-full bg-primary-soft p-1 text-primary">
                        <Check size={12} />
                      </span>
                      {f}
                    </motion.li>
                  ))}
                </ul>
                <Link to="/internships" className="mt-8 block">
                  <MagneticButton variant={p.popular ? "primary" : "secondary"} className="w-full">
                    Apply now <ArrowRight size={16} />
                  </MagneticButton>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Services bento ---------------- */

export function ServicesBento() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured services"
          tone="orange"
          title="IT services for founders and teams."
          subtitle="Beyond internships, Navyan ships production software for startups and growing businesses."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className={i === 0 ? "lg:col-span-2" : ""}>
              <TiltCard className="group h-full overflow-hidden p-7">
                <GlowIcon tone="orange">
                  <Layers size={19} />
                </GlowIcon>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground">{s.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Pill tone="blue" className="!text-[12.5px]">
                        {p}
                      </Pill>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/services"
                  className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-primary"
                >
                  Start a project
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Why choose ---------------- */

const reasons = [
  { icon: BriefcaseBusiness, title: "Real experience", text: "Structured tasks and applied execution instead of passive learning." },
  { icon: Users, title: "Live mentorship", text: "Guidance stays close to the work so you always know what's next." },
  { icon: Layers, title: "Performance tracking", text: "Applications, progress and submissions stay visible in one dashboard." },
  { icon: Award, title: "Rewards & certificates", text: "Strong performers unlock recognition, and every track stays verifiable." },
  { icon: ShieldCheck, title: "Simple application", text: "The full journey is clear, fast and confidence-building from day one." },
];

export function WhyChoose() {
  return (
    <section className="bg-bg-subtle relative overflow-hidden py-24">
      <Container className="relative z-10">
        <SectionHeading eyebrow="Why choose Navyan" title="Why students choose NAVYAN." />
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {reasons.map((r) => (
            <motion.div key={r.title} variants={staggerChild}>
              <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-border/40 bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30">
                {/* Premium animated light sweep on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-primary/5 to-transparent transition-transform duration-1000 group-hover:translate-x-[150%]" />
                
                <div className="relative z-10">
                  <span className="relative inline-flex items-center justify-center p-3 rounded-xl bg-bg-subtle text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] transition-all duration-300">
                    <r.icon size={20} />
                  </span>
                  <h3 className="mt-6 text-[17px] font-bold text-foreground group-hover:text-primary transition-colors">{r.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* ---------------- Testimonials marquee ---------------- */

const testimonials = [
  { name: "Aditi Rane", role: "Data Analytics · 3 months", quote: "The task flow felt like a real job. My dashboard project got me my first interview." },
  { name: "Rahul Menon", role: "UI/UX · 4 weeks", quote: "Free track, but the review feedback was sharper than my college capstone." },
  { name: "Sneha Kulkarni", role: "Android · 6 months", quote: "Certificate verification made recruiters take the internship seriously." },
  { name: "Vikram Shah", role: "Backend · 3 months", quote: "Everything in one dashboard — no chasing coordinators over email." },
];

export function Testimonials() {
  return (
    <section className="overflow-hidden py-32 bg-gradient-to-b from-transparent via-bg-subtle/50 to-transparent">
      <Container>
        <SectionHeading eyebrow="Student outcomes" title="Trusted by students building real portfolios." />
      </Container>
      <div 
        className="group relative mt-16 flex overflow-hidden" 
        style={{ WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-6 pr-6 group-hover:[animation-play-state:paused]"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="card-surface group/card relative w-[380px] shrink-0 overflow-hidden border border-border/40 bg-card p-8 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
              {/* Massive subtle decorative quote mark */}
              <div className="pointer-events-none absolute -right-4 -top-8 text-[140px] font-serif leading-none text-primary/[0.03] transition-all duration-500 group-hover/card:text-primary/[0.06] group-hover/card:-translate-y-2">"</div>
              
              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <p className="text-[16px] leading-relaxed text-foreground/90 font-medium">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="relative grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary font-bold shadow-inner">
                    <span className="absolute inset-0 rounded-full bg-primary/20 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
                    <span className="relative z-10">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-foreground">{t.name}</p>
                    <p className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase opacity-80">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative overflow-hidden py-24">
      {/* Subtle background glow for the FAQ section */}
      <div
        aria-hidden
        className="aurora-orb pointer-events-none absolute -left-[10%] top-[20%] h-[500px] w-[500px] opacity-20"
        style={{ background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)" }}
      />
      <Container className="relative z-10">
        <div className="grid items-start gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div className="sticky top-32">
            <Reveal>
              <Pill>FAQ</Pill>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.1] tracking-tight">
                Got questions? <br />
                <span className="text-muted-foreground">We've got answers.</span>
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted-foreground">
                Everything you need to know about the Navyan internship experience, paid tracks, and verified certificates.
              </p>
              
              <div className="mt-10 mb-8 lg:mb-0">
                <Link to="/contact">
                  <MagneticButton variant="secondary">
                    Still have questions? Contact us <ArrowRight size={16} />
                  </MagneticButton>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.08}>
                  <div
                    className={`card-surface group relative overflow-hidden transition-all duration-500 ${
                      isOpen 
                        ? "border-primary/30 shadow-[0_8px_30px_-12px_rgba(var(--primary-rgb),0.4)] bg-card/80 backdrop-blur-md" 
                        : "card-lift border-border/40 hover:border-border/80 hover:bg-card/40"
                    }`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center gap-5 px-6 py-5 text-left md:px-8 md:py-6"
                    >
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[14px] font-bold transition-all duration-500 ${
                          isOpen 
                            ? "bg-primary text-primary-foreground shadow-[0_0_20px_var(--primary-soft)] scale-110" 
                            : "bg-bg-subtle text-muted-foreground group-hover:bg-primary-soft group-hover:text-primary"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`flex-1 text-[17px] font-bold transition-colors duration-300 ${isOpen ? "text-foreground" : "text-foreground/80 group-hover:text-foreground"}`}>
                        {f.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        className={`shrink-0 transition-colors duration-300 ${isOpen ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}
                      >
                        <ChevronDown size={20} />
                      </motion.span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-7 pl-[84px] text-[15.5px] leading-relaxed text-muted-foreground md:px-8 md:pl-[92px]">
                        {f.a}
                      </p>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */

export function CtaBand() {
  return (
    <section className="pb-8">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-border bg-card px-8 py-20 text-center">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-1/2 bg-[conic-gradient(from_0deg,var(--primary-soft),transparent,var(--accent-soft),transparent,var(--primary-soft))] blur-[80px]"
            />
            <div className="relative">
              <Pill>Start free today</Pill>
              <h2 className="mx-auto mt-6 max-w-2xl text-[clamp(2rem,4.5vw,3rem)] font-bold">
                Apply once. Track everything. Graduate verified.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[17px] text-muted-foreground">
                Join thousands of students turning a 4-week free internship into a real portfolio.
              </p>
              <div className="mt-9 flex justify-center">
                <Link to="/auth">
                  <MagneticButton>
                    Create your account <ArrowRight size={17} />
                  </MagneticButton>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}