import { Link } from "@tanstack/react-router";
import { Github, Instagram, Linkedin, Send, Twitter } from "lucide-react";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Courses", to: "/courses" },
      { label: "Internships", to: "/internships" },
      { label: "Jobs", to: "/jobs" },
      { label: "Services", to: "/services" },
      { label: "Verify certificate", to: "/verify" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "4 weeks — free", to: "/internships" },
      { label: "3 months — paid", to: "/internships" },
      { label: "6 months — paid", to: "/internships" },
      { label: "Resume check", to: "/resume-check" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Create account", to: "/auth" },
      { label: "Log in", to: "/auth" },
      { label: "Contact", to: "/contact" },
      { label: "Start a project", to: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-28 bg-[oklch(0.16_0.018_265)] text-[oklch(0.97_0.004_250)]">
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-block mt-2">
              <img src="/navyan-logo.png" alt="Navyan" className="h-[48px] w-auto drop-shadow-md" />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[oklch(0.72_0.02_258)]">
              One student account for applications, mentorship, performance tracking and verified
              certificates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex max-w-sm items-center gap-2 rounded-2xl border border-white/12 bg-white/5 p-1.5 transition-shadow focus-within:shadow-[0_0_0_4px_var(--primary-soft)]"
            >
              <input
                type="email"
                placeholder="you@college.edu"
                className="w-full bg-transparent px-3 py-2 text-[15px] outline-none placeholder:text-[oklch(0.6_0.02_258)]"
              />
              <button
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Send size={16} />
              </button>
            </form>
            <div className="mt-8 flex gap-3">
              {[Linkedin, Twitter, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-[oklch(0.8_0.02_258)] transition-transform duration-200 hover:-translate-y-1 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-semibold tracking-[0.16em] text-[oklch(0.62_0.02_258)] uppercase">
                  {c.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-[15px] text-[oklch(0.84_0.015_258)] transition-colors hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-[13px] text-[oklch(0.65_0.02_258)] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Navyan. All rights reserved.</p>
          <p>Internships · Jobs · Verified certificates · IT services</p>
        </div>
      </div>
    </footer>
  );
}