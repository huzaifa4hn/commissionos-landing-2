import { motion } from "framer-motion";
import { EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, SectionHeading, EmailButton, Reveal, staggerContainer, staggerItem } from "./ui";

const BENEFITS = [
  "Exclusive Bonuses",
  "Future Product Launch Alerts",
  "AI Marketing Resources",
  "CPA Marketing Tips",
  "Private Discounts",
  "Special Promotions",
  "Limited-Time Offers",
  "New Product Recommendations",
  "Free Training Updates",
  "Exclusive Emails",
];

export default function VIPBenefits() {
  return (
    <section id="vip-benefits" className="cv-auto relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Users className="h-3.5 w-3.5" /> VIP Community
            </>
          }
          title={
            <>
              Why Join Our <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">VIP Community?</span>
            </>
          }
          subtitle="Become an insider and get a steady stream of value delivered straight to your inbox — completely free."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-2"
        >
          {BENEFITS.map((b) => (
            <motion.li
              key={b}
              variants={staggerItem}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:border-emerald-400/30 hover:bg-emerald-400/5"
            >
              <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500">
                <Icon.Check className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="text-sm font-medium text-slate-200 sm:text-base">{b}</span>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <EmailButton size="lg">
              <Icon.Mail className="h-5 w-5" />
              {EMAIL_CTA_COPY.vipCommunity}
            </EmailButton>
            <p className="text-xs text-slate-500">🔒 No spam. Unsubscribe anytime.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
