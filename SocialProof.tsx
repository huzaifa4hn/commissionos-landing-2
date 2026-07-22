import { motion } from "framer-motion";
import { Icon } from "./ui";
import { useCountUp } from "@/hooks/useCountUp";

const ITEMS = [
  { label: "Trusted by Affiliate Marketers", icon: Icon.Users },
  { label: "AI Powered Learning", icon: Icon.Brain },
  { label: "Beginner Friendly", icon: Icon.Sparkles },
  { label: "CPA Marketing Training", icon: Icon.Target },
];

type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

const STATS: Stat[] = [
  { value: 10, suffix: "k+", label: "Marketers onboard" },
  { value: 27, prefix: "$", label: "One-time price" },
  { value: 30, suffix: "-day", label: "Money-back guarantee" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
];

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  const { ref, val } = useCountUp(stat.value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="text-center"
    >
      <p className="text-2xl font-bold text-white sm:text-3xl">
        <span
          ref={ref}
          className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          {stat.prefix}
          {val.toFixed(stat.decimals ?? 0)}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
    </motion.div>
  );
}

export default function SocialProof() {
  return (
    <section className="relative border-y border-white/5 bg-white/[0.02] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Marquee trust bar */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
            {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 whitespace-nowrap">
                <item.icon className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold text-slate-300">{item.label}</span>
                <span className="text-slate-700">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Animated stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <StatItem key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
