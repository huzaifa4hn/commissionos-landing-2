import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, SectionHeading, EmailButton, Reveal } from "./ui";

const TESTIMONIALS = [
  {
    quote: "Easy to understand. The training breaks everything down into simple, follow-along steps.",
    name: "Alex M.",
    role: "Beginner",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    quote: "Professional training from start to finish. It feels like a premium, well-structured course.",
    name: "Jordan T.",
    role: "Affiliate Marketer",
    accent: "from-purple-500 to-fuchsia-400",
  },
  {
    quote: "Helpful AI workflows that actually save me time. I get more done in less time every day.",
    name: "Sam R.",
    role: "Freelancer",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    quote: "A great learning experience. The step-by-step videos kept me engaged and moving forward.",
    name: "Riley K.",
    role: "Side Hustler",
    accent: "from-amber-500 to-orange-400",
  },
  {
    quote: "Modern interface and clean design. Everything is organized and easy to navigate.",
    name: "Casey L.",
    role: "Digital Entrepreneur",
    accent: "from-rose-500 to-pink-400",
  },
  {
    quote: "Responsive support and a genuinely helpful community. My questions were answered quickly.",
    name: "Morgan P.",
    role: "Online Business Owner",
    accent: "from-indigo-500 to-blue-400",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((prev) => (prev + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [paused, go]);

  const active = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Users className="h-3.5 w-3.5" /> Real Feedback
            </>
          }
          title={
            <>
              What members are <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">saying</span>
            </>
          }
          subtitle="Honest, general feedback from members of the CommissionOS community."
        />

        <Reveal>
          <div
            className="relative mx-auto mt-14 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Slider */}
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

              <div className="relative min-h-[220px] sm:min-h-[200px]">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={index}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -40 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Icon.Star key={i} className="h-5 w-5 text-amber-400" />
                      ))}
                    </div>
                    <p className="mt-5 text-pretty text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
                      "{active.quote}"
                    </p>
                    <div className="mt-7 flex items-center gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${active.accent} text-sm font-bold text-white`}
                      >
                        {active.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{active.name}</p>
                        <p className="text-xs text-slate-400">{active.role}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="relative mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Go to testimonial ${i + 1}`}
                      onClick={() => {
                        setDir(i > index ? 1 : -1);
                        setIndex(i);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === index ? "w-6 bg-gradient-to-r from-blue-400 to-purple-400" : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() => go(-1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => go(1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Email CTA */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-slate-400">Want free CPA tips & AI tools delivered to your inbox?</p>
            <EmailButton size="md">
              <Icon.Mail className="h-4 w-4" />
              {EMAIL_CTA_COPY.testimonials}
            </EmailButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
