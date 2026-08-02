import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Clock, Layers, PlayCircle, Sparkles } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Container, Pill, Reveal, TiltCard } from "@/components/site/primitives";
import { courses } from "@/lib/site-data";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Learn with Video Lessons | Navyan" },
      {
        name: "description",
        content:
          "Free and structured video courses on full stack development, Gen AI, data analytics and UI/UX design — watch directly inside Navyan.",
      },
      { property: "og:title", content: "Courses — Learn with Video Lessons | Navyan" },
      { property: "og:description", content: "Clean course cards with direct video access." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoursesPage,
});

function CourseCard({ course, index }: { course: (typeof courses)[number]; index: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <Reveal delay={index * 0.06}>
      <TiltCard className="group h-full overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-bg-subtle">
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${course.videoId}?autoplay=1`}
              title={course.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
              <button
                onClick={() => setPlaying(true)}
                aria-label={`Play ${course.title}`}
                className="relative h-full w-full"
              >
              <img
                src={`https://img.youtube.com/vi/${course.videoId}/hqdefault.jpg`}
                alt={`${course.title} course thumbnail`}
                loading="lazy"
                width={1024}
                height={576}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <motion.span
                whileHover={{ scale: 1.08 }}
                className="btn-3d btn-3d-primary absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full"
              >
                <PlayCircle size={26} />
              </motion.span>
            </button>
          )}
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            {course.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-bg-subtle px-2.5 py-1 text-[12.5px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
          <h2 className="mt-4 text-xl font-bold">{course.title}</h2>
          <p className="mt-2 text-[14.5px] text-muted-foreground">{course.author}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-border pt-4 text-[13.5px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> {course.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Layers size={14} /> {course.lessons} lessons
            </span>
            <span className="ml-auto font-medium text-primary">{course.level}</span>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

function CoursesPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="mesh-bg absolute inset-0" />
          <div className="grid-overlay absolute inset-0 opacity-45" />
          <span className="aurora-orb left-[12%] top-[-6%] h-72 w-72 bg-primary/25" />
          <span
            className="aurora-orb right-[10%] top-[14%] h-64 w-64 bg-accent/25"
            style={{ animationDelay: "-12s" }}
          />
        </div>
        <Container className="relative z-10">
          <Reveal className="max-w-3xl">
            <Pill>
              <Sparkles size={13} /> Published courses
            </Pill>
            <h1 className="mt-5 text-[clamp(2.2rem,5vw,3.25rem)] font-bold">
              Clean course cards with <span className="text-shimmer">direct video access.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
              Watch full lessons in place — no redirects, no clutter. Every course maps to a live
              internship track so you can learn and apply in the same week.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {courses.map((c, i) => (
            <CourseCard key={c.title} course={c} index={i} />
          ))}
        </div>
      </Container>
    </PageShell>
  );
}