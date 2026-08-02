import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { EASE, MagneticButton, Pill } from "@/components/site/primitives";
import { internships, tracks } from "@/lib/site-data";

type Item = (typeof internships)[number];

function InternshipCard({ item, onPreview }: { item: Item; onPreview: (i: Item) => void }) {
  const [track, setTrack] = useState(0);
  return (
    <div className="card-surface card-lift group flex h-full flex-col relative overflow-hidden shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
      <div className="flex flex-1 flex-col relative z-20">
        <div className="relative overflow-hidden border-b border-border/10">
          <img
            src={item.banner}
            alt={`${item.title} internship banner`}
            loading="lazy"
            width={1024}
            height={576}
            className="w-full h-auto aspect-video sm:aspect-[1.5] lg:aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Very subtle inset shadow, responsive */}
          <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] pointer-events-none mix-blend-overlay" />
        </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <Pill className="border-primary/20 bg-primary-soft/10 text-primary">{item.role}</Pill>
        </div>
        <h3 className="mt-5 text-[22px] font-bold tracking-tight text-foreground">{item.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground line-clamp-2">{item.summary}</p>

        <div className="mt-8 flex gap-1.5 rounded-full border border-border/40 bg-bg-subtle/70 p-1.5">
          {tracks.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setTrack(i)}
              className="relative flex-1 rounded-full px-2 py-2 text-[13px] font-medium transition-colors"
            >
              {track === i ? (
                <motion.span
                  layoutId={`track-${item.slug}`}
                  className="btn-3d-primary absolute inset-0 rounded-full"
                  transition={{ duration: 0.35, ease: EASE }}
                />
              ) : null}
              <span className={track === i ? "relative text-primary-foreground" : "relative text-muted-foreground"}>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-baseline justify-between">
          <p className="font-display text-2xl font-bold">{tracks[track].price}</p>
          <p className="text-[13px] text-muted-foreground">{tracks[track].note}</p>
        </div>

        <div className="mt-6 flex gap-2 pt-1">
          <MagneticButton className="flex-1 !px-4">
            Apply now <ArrowRight size={15} />
          </MagneticButton>
          <MagneticButton variant="secondary" className="!px-4" onClick={() => onPreview(item)}>
            Preview role
          </MagneticButton>
        </div>
      </div>
      </div>
    </div>
  );
}

export function InternshipGrid({ limit }: { limit?: number }) {
  const [preview, setPreview] = useState<Item | null>(null);
  const list = limit ? internships.slice(0, limit) : internships;

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-3">
        {list.map((i) => (
          <InternshipCard key={i.slug} item={i} onPreview={setPreview} />
        ))}
      </div>

      <AnimatePresence>
        {preview ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-60 grid place-items-end bg-black/40 p-4 backdrop-blur-md sm:place-items-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="card-surface w-full max-w-lg overflow-hidden"
            >
              <img
                src={preview.banner}
                alt=""
                className="h-40 w-full object-cover"
                width={1024}
                height={576}
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">{preview.title}</h3>
                    <p className="mt-1 text-[14px] text-muted-foreground">{preview.role} · Remote</p>
                  </div>
                  <button
                    onClick={() => setPreview(null)}
                    aria-label="Close"
                    className="btn-3d btn-3d-secondary grid h-9 w-9 place-items-center rounded-full"
                  >
                    <X size={16} />
                  </button>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{preview.summary}</p>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  What you'll use
                </p>
                <ul className="mt-3 space-y-2">
                  {preview.skills.map((s) => (
                    <li key={s} className="flex items-center gap-3 text-[15px]">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-primary-soft text-primary">
                        <Check size={12} />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
                <MagneticButton className="mt-7 w-full">
                  Apply for this role <ArrowRight size={16} />
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}