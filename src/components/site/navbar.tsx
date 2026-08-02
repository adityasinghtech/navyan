import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Internships", to: "/internships" },
  { label: "Jobs", to: "/jobs" },
  { label: "Services", to: "/services" },
  { label: "Resume check", to: "/resume-check" },
  { label: "Verify", to: "/verify" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <div className="sticky top-4 z-50 px-4 lg:px-8">
      <motion.nav
        animate={{ scale: scrolled ? 0.985 : 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "mx-auto flex max-w-[1280px] items-center gap-3 rounded-full border border-border px-4 py-2.5 backdrop-blur-xl transition-shadow duration-300",
          "bg-[color-mix(in_oklab,var(--card)_72%,transparent)]",
          scrolled ? "shadow-[var(--shadow-card-hover)]" : "shadow-[var(--shadow-card)]",
        )}
      >
        <Link to="/" className="flex shrink-0 items-center gap-2 pl-1">
          <img 
            src="/navyan-logo.png" 
            alt="Navyan" 
            className="h-[42px] w-auto drop-shadow-sm invert hue-rotate-180 transition-all duration-300 dark:invert-0 dark:hue-rotate-0" 
          />
        </Link>

        <div className="mx-auto hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="group relative rounded-full px-3 py-2 text-[14.5px] font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
                data-active={active}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-primary transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <Link
            to="/auth"
            className="hidden rounded-full px-4 py-2 text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Log in
          </Link>
          <Link
            to="/auth"
            className="btn-3d btn-3d-primary shine-sweep hidden items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold sm:inline-flex lg:px-5 lg:text-[15px]"
          >
            Create account <ArrowRight size={16} />
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="btn-3d btn-3d-secondary grid h-10 w-10 place-items-center rounded-full lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-[1280px] rounded-3xl border border-border bg-card p-3 shadow-[var(--shadow-card)] lg:hidden"
        >
          {[...links, { label: "Create account", to: "/auth" }].map((l) => (
            <Link
              key={l.to + l.label}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-secondary"
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}