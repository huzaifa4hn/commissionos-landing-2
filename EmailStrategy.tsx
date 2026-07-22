import { motion } from "framer-motion";
import { Icon, SectionHeading, WarriorButton, EmailButton, staggerContainer, staggerItem } from "./ui";

const GOALS = [
  {
    tag: "Goal One",
    title: "Direct Sales",
    desc: "Click any blue button to purchase CommissionOS securely through WarriorPlus and get instant access to the complete system.",
    points: ["One-time payment of $27", "30-day money-back guarantee", "Instant access & lifetime updates"],
    accent: "blue",
  },
  {
    tag: "Goal Two",
    title: "Email List Building",
    desc: "Click any green button to join our VIP Email List and unlock exclusive bonuses, AI tools and launch notifications.",
    points: ["Free bonuses & resources", "AI tools & CPA tips", "Product discounts & alerts"],
    accent: "green",
  },
];

export default function EmailStrategy() {
  return (
    <section id="email-strategy" className="cv-auto relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.1),transparent_60%)] blur-2xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Sparkles className="h-3.5 w-3.5" /> Two Clear Paths
            </>
          }
          title={
            <>
              Choose how you want to <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">get started</span>
            </>
          }
          subtitle="CommissionOS has two simple conversion goals. Blue buttons buy now — green buttons join the list. Clear, transparent and never confusing."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 lg:grid-cols-2"
        >
          {GOALS.map((g) => {
            const isBlue = g.accent === "blue";
            return (
              <motion.div key={g.title} variants={staggerItem} className="h-full">
                <div
                  className={`group relative h-full overflow-hidden rounded-3xl border p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${
                    isBlue
                      ? "border-blue-500/20 bg-gradient-to-br from-blue-600/15 to-transparent hover:border-blue-400/40"
                      : "border-emerald-500/20 bg-gradient-to-br from-emerald-600/15 to-transparent hover:border-emerald-400/40"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                      isBlue
                        ? "border border-blue-400/30 bg-blue-400/10 text-blue-300"
                        : "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                    }`}
                  >
                    {g.tag}
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-white">{g.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{g.desc}</p>

                  <ul className="mt-6 space-y-2.5">
                    {g.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <span
                          className={`inline-flex h-5 w-5 flex-none items-center justify-center rounded-full ${
                            isBlue ? "bg-blue-500/20 text-blue-300" : "bg-emerald-500/20 text-emerald-300"
                          }`}
                        >
                          <Icon.Check className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    {isBlue ? (
                      <WarriorButton>
                        Get Instant Access
                        <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </WarriorButton>
                    ) : (
                      <EmailButton>
                        <Icon.Mail className="h-5 w-5" />
                        Join VIP List
                      </EmailButton>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-sm text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
            Blue = Buy now
            <span className="mx-1 text-slate-600">·</span>
            <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-500" />
            Green = Join the list
          </span>
        </p>
      </div>
    </section>
  );
}
