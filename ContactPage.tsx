import { useState, type FormEvent, type ChangeEvent } from "react";
import { CONTACT } from "@/lib/constants";
import { Icon, Reveal } from "./ui";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="relative min-h-screen px-4 pb-28 pt-32 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <a
            href="#/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Home
          </a>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200 backdrop-blur-md">
            <Icon.Mail className="h-3.5 w-3.5" /> Contact Us
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            We'd love to <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">hear from you</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
            Questions about CommissionOS, your order, or the VIP community? Send us a message and we'll get back to you as soon as possible.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Info column */}
          <Reveal delay={0.2}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300">
                  <Icon.Mail className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-wider text-slate-500">Email Us</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-1 block text-base font-semibold text-white transition hover:text-blue-300"
                >
                  {CONTACT.email}
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-300">
                  <Icon.Clock className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-wider text-slate-500">Response Time</p>
                <p className="mt-1 text-base font-semibold text-white">Within {CONTACT.responseTime}</p>
                <p className="mt-1 text-sm text-slate-400">Mon–Fri, excluding holidays.</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-purple-300">
                  <Icon.Sparkles className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-wider text-slate-500">Quick Answer?</p>
                <p className="mt-1 text-sm text-slate-300">
                  Check the{" "}
                  <a href="#/#faq" className="font-semibold text-blue-300 underline-offset-2 hover:underline">
                    FAQ section
                  </a>{" "}
                  for instant answers to common questions.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.25}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

              {sent ? (
                <div className="relative flex min-h-[360px] flex-col items-center justify-center text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500 shadow-lg shadow-emerald-500/30">
                    <Icon.Check className="h-8 w-8 text-white" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-400">
                    Thanks for reaching out. We've received your message and will reply within {CONTACT.responseTime}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-200">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-200">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder={CONTACT.email}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-200">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <span className="relative flex items-center gap-2">
                      <Icon.Mail className="h-4 w-4" /> Send Message
                    </span>
                  </button>
                  <p className="text-center text-xs text-slate-500">
                    🔒 Your details are safe and never shared.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
