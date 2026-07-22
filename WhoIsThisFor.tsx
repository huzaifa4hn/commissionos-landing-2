import { motion } from "framer-motion";
import { Icon, SectionHeading, GlassCard, staggerContainer, staggerItem } from "./ui";

const AUDIENCE = [
  { icon: Icon.Sparkles, title: "Beginners", desc: "New to online marketing? Start here with a guided, zero-experience path." },
  { icon: Icon.Globe, title: "Affiliate Marketers", desc: "Scale your promotions with AI automation and proven funnel strategies." },
  { icon: Icon.Target, title: "CPA Marketers", desc: "Sharpen your campaigns with organized training and smart scaling methods." },
  { icon: Icon.Bolt, title: "Freelancers", desc: "Add a high-income skill and automate your client work with AI tools." },
  { icon: Icon.Rocket, title: "Digital Entrepreneurs", desc: "Build and grow multiple income streams with a complete marketing system." },
  { icon: Icon.Clock, title: "Side Hustlers", desc: "Generate extra income in your spare time with fast-implementation resources." },
  { icon: Icon.Chart, title: "Online Business Owners", desc: "Systematize your marketing and scale smarter with AI-powered workflows." },
];

export default function WhoIsThisFor() {
  return (
    <section id="who" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={
            <>
              <Icon.Users className="h-3.5 w-3.5" /> Perfect For
            </>
          }
          title={
            <>
              Who Is This <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">For?</span>
            </>
          }
          subtitle="CommissionOS is built for anyone ready to automate and grow their online income with AI — regardless of starting point."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 flex flex-wrap justify-center gap-5"
        >
          {AUDIENCE.map((a) => (
            <motion.div
              key={a.title}
              variants={staggerItem}
              className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)]"
            >
              <GlassCard className="group h-full p-7">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-blue-300 transition-transform duration-500 group-hover:scale-110">
                    <a.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{a.title}</h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                      <Icon.Check className="h-3 w-3" /> Perfect fit
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{a.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
