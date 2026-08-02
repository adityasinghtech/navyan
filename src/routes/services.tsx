import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Eye, Phone, Sparkles } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import {
  Container,
  MagneticButton,
  Pill,
  Reveal,
  TiltCard,
} from "@/components/site/primitives";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Services — Custom Software, AI & Web | Navyan" },
      {
        name: "description",
        content:
          "Navyan builds custom software, AI solutions and high-performance websites for startups and growing businesses.",
      },
      { property: "og:title", content: "IT Services — Custom Software, AI & Web | Navyan" },
      { property: "og:description", content: "Production software for founders and teams." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-45" />
          <span className="aurora-orb left-[10%] top-[-8%] h-72 w-72 bg-accent/25" />
          <span
            className="aurora-orb right-[8%] top-[14%] h-64 w-64 bg-primary/25"
            style={{ animationDelay: "-9s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal>
            <Pill tone="orange">
              <Sparkles size={13} /> Featured services
            </Pill>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5vw,3.25rem)] font-bold">
              Software, AI and web work — <span className="text-shimmer">shipped by our team.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] text-muted-foreground">
              The same engineers who mentor our interns build production systems for founders.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container>
        <div className="grid gap-6 pb-8 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <TiltCard className="group flex h-full flex-col overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={s.image}
                    alt={`${s.title} illustration`}
                    loading="lazy"
                    width={1024}
                    height={576}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[11.5px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md">
                    {s.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                <h2 className="text-[22px] font-bold">{s.title}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted-foreground">{s.blurb}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[14.5px]">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                        <Check size={13} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-5 text-[14.5px] leading-relaxed text-muted-foreground">
                  {s.detail}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <Link to="/contact">
                    <MagneticButton className="!px-5">
                      Apply <ArrowRight size={15} />
                    </MagneticButton>
                  </Link>
                  <Link to="/contact">
                    <MagneticButton variant="secondary" className="!px-5">
                      Book call <Phone size={14} />
                    </MagneticButton>
                  </Link>
                  <Link
                    to="/contact"
                    className="ml-auto inline-flex items-center gap-1.5 text-[14.5px] font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    More details <Eye size={14} />
                  </Link>
                </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </PageShell>
  );
}