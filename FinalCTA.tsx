import { CTA_COPY, EMAIL_CTA_COPY } from "@/lib/constants";
import { Icon, WarriorButton, EmailButton, Reveal } from "./ui";

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-blue-600/20 via-indigo-600/10 to-purple-600/20 p-8 text-center backdrop-blur-xl sm:p-14">
            {/* glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.3),transparent_60%)] blur-2xl" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <Icon.Rocket className="h-3.5 w-3.5" /> Start Today
              </span>

              <h2 className="mx-auto mt-6 max-w-2xl text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
                Ready To Build Your{" "}
                <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                  CPA Marketing Business?
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-blue-100/80 sm:text-lg">
                Take the next step and explore the complete CommissionOS system.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <WarriorButton size="lg">
                  {CTA_COPY.final}
                  <Icon.ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </WarriorButton>
                <EmailButton size="lg">
                  <Icon.Mail className="h-5 w-5" />
                  {EMAIL_CTA_COPY.final}
                </EmailButton>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-blue-100/70">
                <span className="inline-flex items-center gap-1.5">
                  <Icon.Check className="h-4 w-4 text-emerald-400" /> 30-day money-back guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon.Check className="h-4 w-4 text-emerald-400" /> One-time payment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon.Check className="h-4 w-4 text-emerald-400" /> Instant access
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
