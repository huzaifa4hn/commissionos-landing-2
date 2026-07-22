import { motion } from "framer-motion";
import { CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, Reveal, staggerContainer, staggerItem } from "./ui";

const STEPS = [
  {
    num: "01",
    icon: Icon.Lock,
    title: "Get Access",
    desc: "Secure your copy of CommissionOS and unlock the complete system instantly.",
  },
  {
    num: "02",
    icon: Icon.Play,
    title: "Learn The System",
    desc: "Follow the step-by-step video training to understand every part of the platform.",
  },
  {
    num: "03",
    icon: Icon.Target,
    title: "Apply CPA Marketing Strategies",
    desc: "Use the done-for-you resources and proven strategies to launch your first campaigns.",
  },
  {
    num: "04",
    icon: Icon.Trending,
    title: "Grow Smarter With AI",
    desc: "Let AI automate and optimize your workflow as you scale your income.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
              <Icon.Workflow className="h-3.5 w-3.5" /> Simple Process
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
              How It <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              Four simple steps from beginner to confident CPA marketer — guided by AI every step of the way.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16"
        >
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step) => (
              <motion.div key={step.num} variants={staggerItem} className="relative">
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                  {/* Node */}
                  <div className="relative z-10 mb-6 inline-flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl">
                    <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                    <step.icon className="relative h-7 w-7 text-blue-300" />
                    <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-[10px] font-bold text-white shadow-lg">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <WarriorButton size="lg">
              {CTA_COPY.howItWorks}
              <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </WarriorButton>
            <p className="text-sm text-slate-400">Instant access · 30-day money-back guarantee</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
