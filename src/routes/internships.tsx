import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, Pill, Reveal } from "@/components/site/primitives";
import { InternshipGrid } from "@/components/internships/internship-grid";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Open Internships — Navyan" },
      {
        name: "description",
        content:
          "Browse open internships in data analytics, UI/UX and Android. Free 4-week track plus paid 3 and 6 month programs.",
      },
      { property: "og:title", content: "Open Internships — Navyan" },
      { property: "og:description", content: "Free and paid internship tracks with verified certificates." },
    ],
  }),
  component: InternshipsPage,
});

function InternshipsPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden pb-16 pt-28">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-45" />
          <span className="aurora-orb left-[10%] top-[-8%] h-72 w-72 bg-primary/25" />
          <span
            className="aurora-orb right-[8%] top-[14%] h-64 w-64 bg-accent/25"
            style={{ animationDelay: "-9s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal>
            <Pill>Live internships</Pill>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              Explore currently <span className="text-shimmer">open internships</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-muted-foreground">
              Every role runs on the same tracked workflow: apply, review, guided tasks, verified
              certificate.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container>
        <Reveal className="sticky top-24 z-30 mb-10">
          <div className="card-surface magic-border overflow-visible bg-card flex flex-wrap items-center gap-4 p-4">
            <div className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl border-2 border-border/60 bg-bg-subtle/30 px-5 py-3 transition-all focus-within:border-primary/50 focus-within:bg-bg-subtle/60 focus-within:shadow-[0_0_20px_var(--primary-soft)] hover:border-border">
              <Search size={20} className="shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <input
                placeholder="Search roles, skills or domains..."
                className="w-full bg-transparent text-[16px] font-medium tracking-wide outline-none placeholder:font-normal placeholder:tracking-normal"
              />
            </div>
            {["All durations", "Remote", "Free track"].map((f) => (
              <button
                key={f}
                className="btn-3d btn-3d-secondary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-medium"
              >
                <SlidersHorizontal size={16} className="opacity-70" /> {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 pb-8">
          <InternshipGrid />
        </div>
      </Container>
    </PageShell>
  );
}