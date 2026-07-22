import { motion } from "framer-motion";
import { CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, Reveal, staggerContainer, staggerItem } from "./ui";

const BENEFITS = [
  { icon: Icon.Clock, title: "Save Time", desc: "Automate the busywork and get hours back every week." },
  { icon: Icon.Brain, title: "Work Smarter With AI", desc: "Let AI handle research, content and optimization." },
  { icon: Icon.Sparkles, title: "Beginner Friendly Learning", desc: "A guided path that makes complex ideas simple." },
  { icon: Icon.Trending, title: "Build Marketing Skills Faster", desc: "Accelerate your growth with proven frameworks." },
  { icon: Icon.Layers, title: "Organized Training", desc: "A clear, structured curriculum from A to Z." },
  { icon: Icon.Target, title: "Practical Strategies", desc: "Actionable methods you can implement immediately." },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.12),transparent_60%)] blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy & CTA */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
                <Icon.Trending className="h-3.5 w-3.5" /> Why CommissionOS
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                Why <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">CommissionOS?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                Most systems overcomplicate things. CommissionOS cuts through the noise with AI-powered
                automation, organized training and practical strategies — so you spend less time learning
                and more time earning.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-8 space-y-4">
                {BENEFITS.slice(0, 3).map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-md shadow-indigo-500/30">
                      <Icon.Check className="h-3.5 w-3.5 text-white" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white sm:text-base">{b.title}</p>
                      <p className="text-sm text-slate-400">{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-9">
                <WarriorButton size="lg">
                  {CTA_COPY.benefits}
                  <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </WarriorButton>
              </div>
            </Reveal>
          </div>

          {/* Right — benefit cards grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {BENEFITS.map((b) => (
              <motion.div
                key={b.title}
                variants={staggerItem}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300 transition-transform duration-500 group-hover:scale-110">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
