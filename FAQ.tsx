import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CTA_COPY, EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, SectionHeading, Reveal, WarriorButton, EmailButton } from "./ui";

const FAQS = [
  {
    q: "What is CommissionOS?",
    a: "CommissionOS is an AI-powered commission business system that combines automation, CPA marketing strategies, ready-to-use resources and smart workflows to help you build and grow an online income — even as a complete beginner.",
  },
  {
    q: "Who is this for?",
    a: "CommissionOS is perfect for beginners, affiliate marketers, CPA marketers, freelancers, digital entrepreneurs, side hustlers and online business owners who want to automate and grow their income with AI.",
  },
  {
    q: "Do I need experience?",
    a: "No prior experience is needed. The system is designed with beginners in mind, featuring step-by-step video training and a guided, user-friendly dashboard that takes you from zero to launched.",
  },
  {
    q: "Is this beginner friendly?",
    a: "Absolutely. Every part of CommissionOS is organized and simplified for beginners. You get clear training, done-for-you templates and AI tools that handle the technical heavy lifting for you.",
  },
  {
    q: "Can AI really save time?",
    a: "Yes. The AI automation engine handles repetitive tasks like content generation, follow-ups and campaign optimization — saving you hours every week and letting you focus on what actually grows your income.",
  },
  {
    q: "How do I access the training?",
    a: "Once you get access, everything is available instantly inside your member dashboard. The step-by-step video training, resources and AI tools are all organized and ready to use immediately.",
  },
];

function Item({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors hover:border-white/20">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
      >
        <span className="text-sm font-semibold text-white sm:text-base">{q}</span>
        <span
          className={`inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-white/5 text-blue-300 transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:text-base">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Sparkles className="h-3.5 w-3.5" /> FAQ
            </>
          }
          title={
            <>
              Questions? <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">We've got answers</span>
            </>
          }
          subtitle="Everything you need to know before getting started with CommissionOS."
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.05}>
              <Item
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>

        {/* Dual CTA */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl sm:flex-row sm:justify-center sm:p-10">
            <WarriorButton size="lg">
              {CTA_COPY.faq}
              <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </WarriorButton>
            <EmailButton size="lg">
              <Icon.Gift className="h-5 w-5" />
              {EMAIL_CTA_COPY.faq}
            </EmailButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
