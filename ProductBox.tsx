import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { Icon } from "./ui";

/**
 * Premium 3D product box mockup for CommissionOS.
 * Pure CSS/SVG — no external image dependency.
 * Floating, soft shadow, glow effect, centered, responsive.
 */
export default function ProductBox() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center [perspective:1400px]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_60%)] blur-2xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.3),transparent_60%)] blur-2xl" />

      {/* Floating box */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 0, rotateY: 0 }}
        animate={{ opacity: 1, y: [0, -18, 0], rotateX: [-8, -8, -8], rotateY: [-18, -18, -18] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.2 },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          rotateX: { duration: 0.8, delay: 0.2 },
          rotateY: { duration: 0.8, delay: 0.2 },
        }}
        className="relative [transform-style:preserve-3d]"
        style={{ transform: "rotateX(-8deg) rotateY(-18deg)" }}
      >
        {/* Soft ground shadow */}
        <div className="absolute -bottom-10 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-blue-500/30 blur-2xl" />

        {/* Box body */}
        <div className="relative w-[280px] overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] sm:w-[320px]">
          {/* Glossy sweep */}
          <div className="pointer-events-none absolute -left-1/3 -top-1/2 h-[140%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Top edge highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* Brand header */}
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-indigo-500/40">
                <Icon.Bolt className="h-5 w-5 text-white" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-white">{BRAND.name}</p>
                <p className="text-[10px] uppercase tracking-widest text-blue-300/80">AI System</p>
              </div>
            </div>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
              v2.0
            </span>
          </div>

          {/* Faux dashboard preview */}
          <div className="relative mt-4 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Today's Commissions</p>
                <p className="text-lg font-bold text-white">$1,284<span className="text-xs font-semibold text-emerald-400"> +32%</span></p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-bold text-emerald-300">
                <Icon.Trending className="h-3 w-3" /> Live
              </span>
            </div>

            {/* Mini bar chart */}
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600/40 to-purple-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            {/* Stat row */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { l: "Clicks", v: "8.4k" },
                { l: "Conv.", v: "12%" },
                { l: "EPC", v: "$3.10" },
              ].map((s) => (
                <div key={s.l} className="rounded-lg border border-white/5 bg-white/5 p-2">
                  <p className="text-[8px] uppercase tracking-wider text-slate-500">{s.l}</p>
                  <p className="text-xs font-bold text-white">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feature pills */}
          <div className="relative mt-3 flex flex-wrap gap-1.5">
            {["AI Automation", "CPA Ready", "Free Traffic"].map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-300">
                {t}
              </span>
            ))}
          </div>

          {/* CTA strip */}
          <div className="relative mt-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-3 py-2.5">
            <span className="text-[11px] font-semibold text-white">Unlock Full Access</span>
            <Icon.ArrowRight className="h-4 w-4 text-blue-300" />
          </div>
        </div>

        {/* Side face (depth) */}
        <div
          className="absolute right-0 top-0 h-full w-[14px] rounded-r-[2rem] bg-gradient-to-l from-slate-800 to-slate-950"
          style={{ transform: "rotateY(90deg) translateZ(7px)", transformOrigin: "right center" }}
        />
        {/* Top face (depth) */}
        <div
          className="absolute left-0 top-0 h-[14px] w-full rounded-t-[2rem] bg-gradient-to-b from-slate-700/80 to-slate-900"
          style={{ transform: "rotateX(90deg) translateZ(7px)", transformOrigin: "top center" }}
        />
      </motion.div>
    </div>
  );
}
