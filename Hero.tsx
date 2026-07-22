import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BRAND, CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, GradientText } from "./ui";
import heroArtwork from "@/assets/commissionos-hero.png";

const TRUST_BADGES = ["Beginner Friendly", "AI Powered", "CPA Marketing", "Secure Checkout"];

/**
 * Public paths where the user's EXACT uploaded artwork may live. If any of
 * these resolves at runtime we silently upgrade to it; otherwise the inlined
 * faithful recreation (`heroArtwork`) is shown so the hero is never empty.
 */
const REAL_ARTWORK_CANDIDATES = [
  "/commissionos-product.png",
  "/commissionos.png",
  "/product.png",
  "/image.png",
  "/commissionos-product.jpg",
  "/commissionos.jpg",
  "/product.jpg",
  "/image.jpg",
  "/hero.png",
  "/hero.jpg",
];

function HeroProductImage() {
  // Inlined into the build → guaranteed visible on first paint, no flash.
  const [src, setSrc] = useState<string>(heroArtwork);

  // Silent upgrade: if the user's original file is present under any common
  // name, swap to it transparently. Never blocks the initial render.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const candidate of REAL_ARTWORK_CANDIDATES) {
        if (cancelled) return;
        const ok = await new Promise<boolean>((resolve) => {
          const im = new Image();
          im.onload = () => resolve(true);
          im.onerror = () => resolve(false);
          im.src = candidate;
        });
        if (ok && !cancelled) {
          setSrc(candidate);
          return;
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative mx-auto flex w-[90%] max-w-[550px] items-center justify-center">
      {/* Soft blue glow behind the product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,130,246,0.45),rgba(99,102,241,0.18)_45%,transparent_70%)] blur-2xl"
        style={{ animation: "pulse-glow 6s ease-in-out infinite" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.28),transparent_65%)] blur-2xl"
      />

      {/* Floating product artwork */}
      <motion.img
        src={src}
        alt="CommissionOS — AI-Powered Commission Business System product"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: [0, -16, 0], scale: 1 }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8 },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
        }}
        draggable={false}
        className="relative z-10 block h-auto w-full select-none rounded-[28px] ring-1 ring-white/10 [filter:drop-shadow(0_30px_60px_rgba(37,99,235,0.45))_drop-shadow(0_10px_24px_rgba(0,0,0,0.6))]"
      />

      {/* Ambient spotlight floor under the product */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 z-0 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-blue-500/30 blur-2xl"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background ambient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_60%)] blur-2xl" />
        <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.18),transparent_60%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {BRAND.tagline}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Build a Smarter <GradientText>CPA Marketing</GradientText> Business With AI
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {BRAND.name} combines AI automation, CPA marketing strategies, ready-to-use resources and smart
            marketing workflows to help beginners build an online business faster.
          </motion.p>
        </div>

        {/* Product artwork — large, centered, floating */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16"
        >
          <HeroProductImage />
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-4 sm:mt-14"
        >
          <WarriorButton size="lg">
            {CTA_COPY.hero}
            <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </WarriorButton>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {TRUST_BADGES.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1.5 text-sm text-slate-300">
                <Icon.Check className="h-4 w-4 text-emerald-400" />
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
