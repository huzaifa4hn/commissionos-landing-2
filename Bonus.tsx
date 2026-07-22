import { motion } from "framer-motion";
import { EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, EmailButton, SectionHeading, GlassCard, Reveal, staggerContainer, staggerItem } from "./ui";

const BONUSES = [
  {
    num: "Bonus #1",
    icon: Icon.Layers,
    title: "CPA Resource Pack",
    desc: "A curated vault of CPA offers, tracking templates and campaign checklists to jumpstart your first promotion.",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    num: "Bonus #2",
    icon: Icon.Brain,
    title: "AI Marketing Toolkit",
    desc: "Ready-to-use AI prompts and workflows for content, ads, emails and research that multiply your output.",
    accent: "from-purple-500 to-fuchsia-400",
  },
  {
    num: "Bonus #3",
    icon: Icon.Layers,
    title: "Landing Page Templates",
    desc: "High-converting, customizable landing page templates designed to maximize opt-ins and sales.",
    accent: "from-indigo-500 to-blue-400",
  },
  {
    num: "Bonus #4",
    icon: Icon.Rocket,
    title: "Future Bonus Updates",
    desc: "Ongoing access to all future bonus releases and system updates at no additional cost.",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    num: "Bonus #5",
    icon: Icon.Gift,
    title: "Special Product Discounts",
    desc: "Exclusive member-only discounts on complementary tools and future product launches.",
    accent: "from-amber-500 to-orange-400",
  },
];

export default function Bonus() {
  return (
    <section id="bonuses" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Gift className="h-3.5 w-3.5" /> Limited Time
            </>
          }
          title={
            <>
              FREE <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">Exclusive Bonuses</span>
            </>
          }
          subtitle="Unlock five premium bonuses — absolutely free when you join CommissionOS today. Each one is engineered to accelerate your results."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 flex flex-wrap justify-center gap-5"
        >
          {BONUSES.map((b) => (
            <motion.div
              key={b.title}
              variants={staggerItem}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)]"
            >
              <GlassCard className="group relative h-full overflow-hidden p-7">
                <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  {b.num}
                </span>
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${b.accent} shadow-lg transition-transform duration-500 group-hover:scale-110`}
                >
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{b.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <Icon.Check className="h-3.5 w-3.5" /> Included Free
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Email CTA */}
        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <EmailButton size="lg">
              <Icon.Gift className="h-5 w-5" />
              {EMAIL_CTA_COPY.bonus}
            </EmailButton>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
              Join our VIP email community to receive exclusive bonuses, new AI tools, product discounts
              and future launch notifications directly in your inbox.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
