import { CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, Reveal } from "./ui";
import ProductBox from "./ProductBox";

const INSIDE = [
  "AI campaign generator & optimizer",
  "Done-for-you CPA offer vault",
  "Free traffic playbooks & templates",
  "Email swipe & creative library",
  "Automated follow-up workflows",
  "Step-by-step beginner training",
];

export default function ProductShowcase() {
  return (
    <section id="showcase" className="relative overflow-hidden py-24 sm:py-32">
      {/* glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_60%)] blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl" />
              <ProductBox />
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
                <Icon.Layers className="h-3.5 w-3.5" /> Product Showcase
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                See exactly what's <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">inside CommissionOS</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                One complete system that replaces a dozen tools. Every resource, workflow and strategy is
                pre-built so you can launch your first campaign today.
              </p>
            </Reveal>

            <ul className="mt-7 space-y-3">
              {INSIDE.map((item, i) => (
                <Reveal key={item} delay={0.12 + i * 0.06}>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-md shadow-indigo-500/30">
                      <Icon.Check className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="text-sm text-slate-200 sm:text-base">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.5}>
              <div className="mt-9">
                <WarriorButton>
                  {CTA_COPY.showcase}
                  <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </WarriorButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
