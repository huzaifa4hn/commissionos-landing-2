import { motion } from "framer-motion";
import { Icon, EmailButton, Reveal, staggerContainer, staggerItem } from "./ui";

const PERKS = [
  "Free Bonuses",
  "CPA Marketing Tips",
  "AI Tools",
  "Product Launch Alerts",
  "Exclusive Discounts",
  "Limited-Time Deals",
  "Special Resources",
];

export default function VIPList() {
  return (
    <section id="vip" className="relative overflow-hidden py-24 sm:py-32">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-xl sm:p-12">
            {/* glow accents */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                <Icon.Gift className="h-3.5 w-3.5" /> VIP Insider
              </span>

              <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                Become a <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">VIP Insider</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
                Join our private email community and receive:
              </p>

              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2"
              >
                {PERKS.map((perk) => (
                  <motion.li
                    key={perk}
                    variants={staggerItem}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left"
                  >
                    <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500">
                      <Icon.Check className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="text-sm font-medium text-slate-200 sm:text-base">{perk}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-10">
                <EmailButton size="lg">
                  <Icon.Mail className="h-5 w-5" />
                  Join FREE VIP List
                </EmailButton>
                <p className="mt-3 text-xs text-slate-500">🔒 No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
