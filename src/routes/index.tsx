import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, MagneticButton, SectionHeading } from "@/components/site/primitives";
import { Hero } from "@/components/home/hero";
import { DashboardPreview } from "@/components/home/dashboard-preview";
import {
  CtaBand,
  Faq,
  HowItWorks,
  Programs,
  ServicesBento,
  Testimonials,
  WhyChoose,
} from "@/components/home/sections";
import { InternshipGrid } from "@/components/internships/internship-grid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navyan — Internships, Jobs & Verified Certificates" },
      {
        name: "description",
        content:
          "Free 4-week and paid 3 & 6 month internships with live tracking, mentorship and verified certificates. Plus a job board and IT services.",
      },
      { property: "og:title", content: "Navyan — Internships, Jobs & Verified Certificates" },
      {
        property: "og:description",
        content: "Apply, track every stage, and graduate with a verified certificate.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <HowItWorks />
      <Programs />
      <DashboardPreview />
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Live internships"
              title="Explore currently open internships."
              subtitle="Pick a domain, choose your duration, and preview the role before applying."
            />
            <Link to="/internships">
              <MagneticButton variant="secondary">
                View all <ArrowRight size={16} />
              </MagneticButton>
            </Link>
          </div>
          <div className="mt-14">
            <InternshipGrid />
          </div>
        </Container>
      </section>
      <ServicesBento />
      <WhyChoose />
      <Testimonials />
      <Faq />
      <CtaBand />
    </PageShell>
  );
}
