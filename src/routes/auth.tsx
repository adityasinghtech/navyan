import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, BadgeCheck, Check, Layers, Loader2, ShieldCheck, Sparkles } from "lucide-react";
import { EASE, GlowIcon, MagneticButton, Pill } from "@/components/site/primitives";
import { ThemeToggle } from "@/components/site/theme-toggle";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Create your Navyan account" },
      {
        name: "description",
        content:
          "One account for internship applications, offer letters, task submissions and verified certificates.",
      },
      { property: "og:title", content: "Create your Navyan account" },
      { property: "og:description", content: "Track applications, tasks and certificates in one place." },
    ],
  }),
  component: AuthPage,
});

type Status = "idle" | "loading" | "done";

function Field({
  label,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focus, setFocus] = useState(false);
  const float = focus || value.length > 0;
  return (
    <div className="relative">
      <motion.label
        animate={{
          y: float ? -10 : 0,
          fontSize: float ? "11.5px" : "15px",
          color: focus ? "var(--primary)" : "var(--muted-foreground)",
        }}
        transition={{ duration: 0.2, ease: EASE }}
        className="pointer-events-none absolute top-4 left-4 origin-left tracking-wide"
      >
        {label}
      </motion.label>
      <input
        type={type}
        value={value}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[14px] border border-border bg-bg-subtle px-4 pt-7 pb-2.5 text-[15px] outline-none transition-shadow focus:border-primary/40 focus:shadow-[0_0_0_4px_var(--primary-soft)]"
      />
    </div>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const strength = Math.min(password.length / 12, 1);
  const strengthColor = strength > 0.75 ? "var(--success)" : strength > 0.4 ? "var(--accent)" : "var(--destructive)";

  const submit = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("done");
      setTimeout(() => {
        navigate({ to: "/" });
      }, 700);
    }, 1200);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-20">
        <div className="mb-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary font-bold text-primary-foreground shadow-[var(--shadow-glow)]">
              N
            </span>
            <span className="font-display text-[17px] font-bold">Navyan</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="inline-flex rounded-full border border-border bg-bg-subtle p-1.5">
            {(["signup", "login"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className="relative rounded-full px-5 py-2 text-[14px] font-medium"
              >
                {mode === m ? (
                  <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-primary" />
                ) : null}
                <span className={mode === m ? "relative text-primary-foreground" : "relative text-muted-foreground"}>
                  {m === "signup" ? "Create account" : "Log in"}
                </span>
              </button>
            ))}
          </div>

          <h1 className="mt-8 text-[clamp(1.9rem,4vw,2.4rem)] font-bold">
            {mode === "signup" ? "Start your internship journey." : "Welcome back."}
          </h1>
          <p className="mt-3 text-[16px] text-muted-foreground">
            One account for applications, offer letters, submissions and verified certificates.
          </p>

          <div className="mt-8 space-y-4">
            {mode === "signup" ? <Field label="Full name" value={name} onChange={setName} /> : null}
            <Field label="Email address" type="email" value={email} onChange={setEmail} />
            <div>
              <Field label="Password" type="password" value={password} onChange={setPassword} />
              {mode === "signup" && password ? (
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full rounded-full"
                    animate={{ width: `${strength * 100}%`, backgroundColor: strengthColor }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              ) : null}
            </div>

            <MagneticButton className="w-full" onClick={submit}>
              <AnimatePresence mode="wait" initial={false}>
                {status === "idle" ? (
                  <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                    {mode === "signup" ? "Create account" : "Log in"} <ArrowRight size={16} />
                  </motion.span>
                ) : status === "loading" ? (
                  <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Loader2 size={18} className="animate-spin" />
                  </motion.span>
                ) : (
                  <motion.span key="d" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-2">
                    <Check size={17} /> Account ready
                  </motion.span>
                )}
              </AnimatePresence>
            </MagneticButton>

            <p className="text-center text-[14px] text-muted-foreground">
              {mode === "signup" ? "Already have an account? " : "New to Navyan? "}
              <button
                onClick={() => setMode(mode === "signup" ? "login" : "signup")}
                className="font-medium text-primary"
              >
                {mode === "signup" ? "Log in" : "Create one"}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Animated mesh panel */}
      <div className="relative hidden overflow-hidden bg-bg-subtle lg:block">
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-1/3 bg-[conic-gradient(from_0deg,var(--primary-soft),transparent_35%,var(--accent-soft),transparent_70%,var(--primary-soft))] blur-[70px]"
        />
        <motion.div
          aria-hidden
          animate={{ rotate: -360 }}
          transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
          className="absolute -right-1/4 -bottom-1/4 h-[600px] w-[600px] rounded-full bg-[conic-gradient(from_180deg,var(--accent-soft),transparent_60%)] blur-[80px]"
        />

        <div className="relative flex h-full flex-col justify-center px-16">
          <Pill className="self-start">
            <Sparkles size={14} /> Built for students
          </Pill>
          <p className="mt-6 max-w-md font-display text-[2.6rem] leading-[1.1] font-bold">
            Apply once. Track everything. Graduate verified.
          </p>
          <p className="mt-5 max-w-md text-[17px] text-muted-foreground">
            Free 4-week track, paid 3 and 6 month programs, live mentorship and certificates
            employers can verify in seconds.
          </p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
            className="mt-12 grid max-w-md grid-cols-3 gap-4"
          >
            {[
              { icon: Layers, label: "Task flow" },
              { icon: ShieldCheck, label: "Mentorship" },
              { icon: BadgeCheck, label: "Verified" },
            ].map((f) => (
              <motion.div
                key={f.label}
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                className="card-surface flex flex-col items-center gap-3 p-5"
              >
                <GlowIcon>
                  <f.icon size={18} />
                </GlowIcon>
                <span className="text-[13.5px] font-medium">{f.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}