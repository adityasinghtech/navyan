import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CalendarClock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, MagneticButton, Pill, Reveal, EASE } from "@/components/site/primitives";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Navyan — Start a Project or Book a Call" },
      {
        name: "description",
        content:
          "Send your project requirements or book a discovery call with the Navyan team for software, AI and web development work.",
      },
      { property: "og:title", content: "Contact Navyan — Start a Project or Book a Call" },
      { property: "og:description", content: "Share your idea, timeline and expectations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const modes = [
  {
    id: "inquiry",
    icon: MessageSquare,
    title: "Service inquiry",
    desc: "Send requirements and let us get back with scope and next steps.",
  },
  {
    id: "call",
    icon: CalendarClock,
    title: "Book a call",
    desc: "Reserve a preferred date and time for a discovery discussion.",
  },
] as const;

function Field({
  label,
  placeholder,
  type = "text",
  area,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  area?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[13.5px] font-medium text-muted-foreground">{label}</span>
      {area ? (
        <textarea
          rows={5}
          placeholder={placeholder}
          className="mt-2 w-full resize-y rounded-2xl border border-border bg-card px-4 py-3 text-[15px] outline-none transition-shadow focus:shadow-[0_0_0_4px_var(--primary-soft)]"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="mt-2 w-full rounded-full border border-border bg-card px-4 py-3 text-[15px] outline-none transition-shadow focus:shadow-[0_0_0_4px_var(--primary-soft)]"
        />
      )}
    </label>
  );
}

function ContactPage() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("inquiry");
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-45" />
          <span className="aurora-orb left-[10%] top-[-8%] h-72 w-72 bg-primary/25" />
          <span
            className="aurora-orb right-[8%] top-[16%] h-64 w-64 bg-accent/25"
            style={{ animationDelay: "-10s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal className="max-w-3xl">
            <Pill tone="orange">Contact</Pill>
            <h1 className="mt-5 text-[clamp(2.2rem,5vw,3.25rem)] font-bold">
              Let&apos;s talk about <span className="text-shimmer">your product.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
              Share a bit about your idea, timeline and expectations, or book a call directly.
              We&apos;ll respond with an honest view of what it takes to ship it well.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-8">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="card-surface gradient-ring p-6 sm:p-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {modes.map((m) => {
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setMode(m.id)}
                      className="relative rounded-2xl border border-border p-5 text-left transition-colors"
                    >
                      {active ? (
                        <motion.span
                          layoutId="contact-mode"
                          transition={{ duration: 0.35, ease: EASE }}
                          className="absolute inset-0 rounded-2xl bg-primary-soft ring-1 ring-primary/25"
                        />
                      ) : null}
                      <span className="relative flex items-center gap-2 text-[16px] font-semibold">
                        <m.icon size={16} className={active ? "text-primary" : "text-muted-foreground"} />
                        {m.title}
                      </span>
                      <span className="relative mt-1.5 block text-[13.5px] leading-relaxed text-muted-foreground">
                        {m.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                <Field label="Name" />
                <Field label="Email" type="email" />
                <Field label="Phone / WhatsApp" />
                <Field label="Company / Brand" />
                {mode === "inquiry" ? (
                  <>
                    <Field label="Service" placeholder="e.g. Web App, MVP" />
                    <Field label="Budget range (optional)" placeholder="e.g. ₹2L–₹5L" />
                    <div className="sm:col-span-2">
                      <Field
                        label="Project description"
                        area
                        placeholder="Tell us about your idea, target users, and what success would look like."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <Field label="Preferred date" type="date" />
                    <Field label="Preferred time" type="time" />
                    <div className="sm:col-span-2">
                      <Field label="What should we prepare?" area placeholder="Agenda for the call." />
                    </div>
                  </>
                )}
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <MagneticButton type="submit">
                    {mode === "inquiry" ? "Send inquiry" : "Request call"} <ArrowRight size={16} />
                  </MagneticButton>
                  {sent ? (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[14px] text-success"
                    >
                      Thanks — we&apos;ll get back within one working day.
                    </motion.span>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-surface flex h-full flex-col gap-5 p-6 sm:p-8">
              {[
                { icon: Mail, label: "Email", value: "hello@navyan.online" },
                { icon: Phone, label: "Phone / WhatsApp", value: "+91 90000 00000" },
                { icon: MapPin, label: "Working remotely", value: "India · GMT+5:30" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <span className="icon-glow shrink-0">
                    <c.icon size={17} />
                  </span>
                  <div>
                    <p className="text-[13px] text-muted-foreground">{c.label}</p>
                    <p className="text-[15.5px] font-medium">{c.value}</p>
                  </div>
                </div>
              ))}
              <div className="mt-2 rounded-2xl bg-bg-subtle p-5">
                <p className="text-[15px] font-semibold">Typical response time</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                  Under 24 hours on working days. Discovery calls are 30 minutes and free.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </PageShell>
  );
}