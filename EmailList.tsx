import { motion } from "framer-motion";
import { EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, EmailButton, Reveal, staggerContainer, staggerItem } from "./ui";

const PERKS = [
  { icon: Icon.Sparkles, label: "New AI Product Alerts" },
  { icon: Icon.Target, label: "High Quality CPA Opportunities" },
  { icon: Icon.Gift, label: "Exclusive Bonuses" },
  { icon: Icon.Gift, label: "Launch Discounts" },
  { icon: Icon.Layers, label: "Marketing Resources" },
  { icon: Icon.Play, label: "Helpful Tutorials" },
  { icon: Icon.Clock, label: "Limited-Time Promotions" },
];

export default function EmailList() {
  return (
    <section id="email-list" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_60%)] blur-2xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-xl sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-emerald-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                <Icon.Mail className="h-3.5 w-3.5" /> Private Community
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                Never Miss A <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">Winning Opportunity</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
                Become part of our private email community.
              </p>
            </Reveal>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2"
            >
              {PERKS.map((perk) => (
                <motion.li
                  key={perk.label}
                  variants={staggerItem}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left"
                >
                  <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500">
                    <Icon.Check className="h-3.5 w-3.5 text-white" />
                  </span>
                  <span className="text-sm font-medium text-slate-200 sm:text-base">{perk.label}</span>
                </motion.li>
              ))}
            </motion.ul>

            <Reveal delay={0.4}>
              <div className="mt-10">
                <EmailButton size="lg">
                  <Icon.Mail className="h-5 w-5" />
                  {EMAIL_CTA_COPY.emailList}
                </EmailButton>
                <p className="mt-3 text-xs text-slate-500">🔒 No spam. Unsubscribe anytime.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
