import { motion } from "framer-motion";
import { Icon, SectionHeading, GlassCard, staggerContainer, staggerItem } from "./ui";

const TRUST = [
  {
    icon: Icon.Lock,
    title: "Secure Checkout",
    desc: "Encrypted, secure payment processing through WarriorPlus so your details stay safe.",
  },
  {
    icon: Icon.Sparkles,
    title: "Beginner Friendly",
    desc: "No experience needed — a guided path takes you from zero to launched with confidence.",
  },
  {
    icon: Icon.Play,
    title: "Step-by-Step Learning",
    desc: "Clear, structured video lessons that walk you through every part of the system.",
  },
  {
    icon: Icon.Brain,
    title: "AI Powered System",
    desc: "AI automation handles the heavy lifting so you get more done in less time.",
  },
  {
    icon: Icon.Sparkles,
    title: "Modern Training",
    desc: "Up-to-date strategies and a fresh, modern interface built for today's marketers.",
  },
  {
    icon: Icon.Layers,
    title: "Professional Resources",
    desc: "Done-for-you templates, swipes and assets crafted by professionals, ready to use.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="cv-auto relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Shield className="h-3.5 w-3.5" /> Trust &amp; Credibility
            </>
          }
          title={
            <>
              Built on trust, backed by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">quality</span>
            </>
          }
          subtitle="Every detail of CommissionOS is designed to be safe, beginner-friendly and genuinely effective — so you can build with total confidence."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TRUST.map((t) => (
            <motion.div key={t.title} variants={staggerItem}>
              <GlassCard className="group h-full p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-300 transition-transform duration-500 group-hover:scale-110">
                  <t.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{t.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
