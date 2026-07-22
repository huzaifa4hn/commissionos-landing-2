import { BRAND, CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, Reveal } from "./ui";

const INCLUDES = [
  "Full CommissionOS platform access",
  "AI automation & campaign engine",
  "Done-for-you CPA offer vault",
  "Free traffic strategy playbooks",
  "Email swipes & creative library",
  "Smart marketing workflows",
  "Step-by-step beginner training",
  "Lifetime updates & new resources",
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.15),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
              <Icon.Rocket className="h-3.5 w-3.5" /> One-Time Payment
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
              Get <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">lifetime access</span> for less than a dinner
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              No monthly subscriptions. No hidden fees. Just one payment and everything is yours — forever.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 backdrop-blur-xl sm:p-10">
            {/* glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-300">{BRAND.name}</p>
                  <p className="text-xs text-slate-400">Complete AI CPA System</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                  Best Value
                </span>
              </div>

              <div className="mt-6 flex items-end gap-3">
                <span className="text-6xl font-bold tracking-tight text-white sm:text-7xl">${BRAND.price}</span>
                <div className="mb-2">
                  <span className="block text-sm text-slate-500 line-through">$97</span>
                  <span className="text-sm font-semibold text-emerald-400">Save 72%</span>
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-400">One-time payment · Lifetime access</p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                      <Icon.Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <WarriorButton size="lg" className="w-full">
                  {CTA_COPY.pricing}
                  <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </WarriorButton>
              </div>

              {/* Guarantee */}
              <div className="mt-7 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500">
                  <Icon.Shield className="h-5 w-5 text-white" />
                </span>
                <div className="text-left">
                  <p className="text-sm font-semibold text-white">{BRAND.guarantee}</p>
                  <p className="text-xs text-slate-400">Try it risk-free. Not satisfied? Get a full refund.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
