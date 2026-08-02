import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function PageShell({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-primary via-accent to-primary"
      />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}