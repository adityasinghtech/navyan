import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** True only on devices with a real hovering pointer (mouse/trackpad). */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-6 lg:px-20", className)}>{children}</div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const staggerChild = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export function Pill({
  children,
  tone = "blue",
  className,
}: {
  children: ReactNode;
  tone?: "blue" | "orange" | "green";
  className?: string;
}) {
  const tones = {
    blue: "bg-primary-soft text-primary border-primary/25",
    orange: "bg-accent-soft text-accent border-accent/30",
    green: "bg-success/10 text-success border-success/25",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function GlowIcon({
  children,
  tone = "blue",
  className,
}: {
  children: ReactNode;
  tone?: "blue" | "orange";
  className?: string;
}) {
  return (
    <span className={cn(tone === "blue" ? "icon-glow" : "icon-glow-accent", className)}>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "blue",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  tone?: "blue" | "orange";
}) {
  return (
    <Reveal className="max-w-3xl">
      <Pill tone={tone === "blue" ? "blue" : "orange"}>{eyebrow}</Pill>
      <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.5rem)] font-bold">{title}</h2>
      {subtitle ? <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{subtitle}</p> : null}
    </Reveal>
  );
}

export function MagneticButton({
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const fine = useFinePointer();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const px = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const rotateX = useTransform(py, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(px, [-0.5, 0.5], ["-11deg", "11deg"]);

  const variants = {
    primary: "btn-3d btn-3d-primary shine-sweep",
    secondary: "btn-3d btn-3d-secondary shine-sweep",
    ghost: "text-foreground hover:bg-secondary",
  } as const;

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      style={{ x, y, rotateX, rotateY, transformPerspective: 700 }}
      whileTap={{ scale: 0.96 }}
      onMouseMove={(e) => {
        if (!fine) return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const strength = window.innerWidth < 1024 ? 0.12 : 0.22;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * (strength + 0.04));
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        px.set(0);
        py.set(0);
      }}
      className={cn(
        "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-semibold tracking-[-0.01em] will-change-transform sm:min-h-12 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-[15px] lg:px-7",
        variants[variant],
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

export function CountUp({
  to,
  suffix = "",
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function TiltCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const mx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateX = useTransform(my, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mx, [-0.5, 0.5], ["-5deg", "5deg"]);

  return (
    <motion.div
      ref={ref}
      style={fine ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      onMouseMove={(e) => {
        if (!fine) return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className={cn("card-surface card-3d card-lift", className)}
    >
      {children}
    </motion.div>
  );
}