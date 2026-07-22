import { motion } from "framer-motion";
import { Icon, SectionHeading, GlassCard, staggerContainer, staggerItem } from "./ui";

const FEATURES = [
  {
    icon: Icon.Workflow,
    title: "AI Powered Workflow",
    desc: "Automated sequences that handle repetitive tasks so you can focus on growing revenue.",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    icon: Icon.Target,
    title: "CPA Marketing Training",
    desc: "Step-by-step strategies covering offer selection, tracking and scaling profitable campaigns.",
    accent: "from-purple-500 to-fuchsia-400",
  },
  {
    icon: Icon.Layers,
    title: "Ready-To-Use Marketing System",
    desc: "A complete, pre-built system with funnels, assets and workflows ready to deploy instantly.",
    accent: "from-indigo-500 to-blue-400",
  },
  {
    icon: Icon.Sparkles,
    title: "Beginner Friendly",
    desc: "No prior experience needed. A guided experience that takes you from zero to launched fast.",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    icon: Icon.Chart,
    title: "High Converting Funnel Strategies",
    desc: "Battle-tested funnel architectures proven to turn cold traffic into paying commissions.",
    accent: "from-amber-500 to-orange-400",
  },
  {
    icon: Icon.Bolt,
    title: "Marketing Automation",
    desc: "Set up once, run forever. Automated follow-ups and lead nurturing on complete autopilot.",
    accent: "from-rose-500 to-pink-400",
  },
  {
    icon: Icon.Brain,
    title: "AI Productivity Tools",
    desc: "AI writing, research and optimization tools that multiply your output in minutes.",
    accent: "from-violet-500 to-purple-400",
  },
  {
    icon: Icon.Play,
    title: "Step-by-Step Video Training",
    desc: "Clear, concise video lessons walking you through every part of the system in detail.",
    accent: "from-sky-500 to-blue-400",
  },
  {
    icon: Icon.Rocket,
    title: "Fast Implementation",
    desc: "Pre-built templates and copy-paste resources let you launch your first campaign today.",
    accent: "from-cyan-500 to-teal-400",
  },
  {
    icon: Icon.Trending,
    title: "Smart Scaling Methods",
    desc: "Learn how to scale winning campaigns without increasing risk or ad spend.",
    accent: "from-fuchsia-500 to-pink-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Sparkles className="h-3.5 w-3.5" /> Powerful Features
            </>
          }
          title={
            <>
              Everything You Need To Build A Smarter{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                CPA Marketing Business
              </span>
            </>
          }
          subtitle="Ten powerful capabilities working together — AI automation, proven CPA strategies and done-for-you resources that help you launch, grow and scale faster."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 flex flex-wrap justify-center gap-5"
        >
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)]"
            >
              <GlassCard className="group h-full p-7">
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.accent} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                >
                  <f.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
