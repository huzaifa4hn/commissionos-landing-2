import { BRAND, CONTACT, EMAIL_CTA_COPY, FOOTER_LINKS, NAV_LINKS } from "@/lib/constants";
import { Icon, EmailButton } from "./ui";

const SOCIALS = [
  { label: "Facebook", href: CONTACT.facebook, path: "M14 9h3l.5-3H14V4.5c0-.8.3-1.5 1.5-1.5H17V.2C16.6.1 15.5 0 14.3 0 11.8 0 10 1.5 10 4.3V6H7v3h3v9h4V9Z" },
  { label: "Instagram", href: CONTACT.instagram, path: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4Zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3Zm6.9-11.3a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5Z" },
  { label: "YouTube", href: CONTACT.youtube, path: "M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.7-1.7C19.4 5.2 12 5.2 12 5.2s-7.4 0-8.9.4A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.7 1.7c1.5.4 8.9.4 8.9.4s7.4 0 8.9-.4a2.5 2.5 0 0 0 1.7-1.7C23 15.2 23 12 23 12Zm-13 3V9l5 3-5 3Z" },
  { label: "Telegram", href: CONTACT.telegram, path: "M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.3-4.9 9-8.1c.4-.3-.1-.5-.6-.2L6.1 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5l18.4-7.1c.8-.3 1.6.2 1.9 1.2Z" },
  { label: "Email", href: `mailto:${CONTACT.email}`, path: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7L4 7v10h16V7l-8 5Zm0-2 6.5-4H5.5L12 10Z" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <a href="#/" className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-indigo-500/30">
                <Icon.Bolt className="h-5 w-5 text-white" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">{BRAND.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {BRAND.tagline}. Automate and grow your online income with AI-powered CPA marketing —
              built for beginners and experts alike.
            </p>

            {/* Newsletter */}
            <div className="mt-6 max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <p className="text-sm font-semibold text-white">Join our newsletter</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Join our newsletter for exclusive bonuses, AI tools, CPA marketing resources and new
                product launch notifications.
              </p>
              <div className="mt-4">
                <EmailButton size="md" className="w-full">
                  <Icon.Mail className="h-4 w-4" />
                  {EMAIL_CTA_COPY.footer}
                </EmailButton>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-slate-400 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <Icon.Shield className="h-4 w-4 text-emerald-400" /> {BRAND.guarantee}
              </p>
              <p className="flex items-center gap-2">
                <Icon.Lock className="h-4 w-4 text-blue-400" /> Secure checkout
              </p>
            </div>
          </div>
        </div>

        {/* Affiliate disclosure */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-300">
              <Icon.Globe className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Affiliate Disclosure</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Some links on this website are affiliate links. If you purchase through these links we
                may earn a commission at no additional cost to you. This helps support the creation of
                free content and resources. Thank you for your support.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">{BRAND.copyright}</p>
          <p className="max-w-2xl text-center text-xs text-slate-600 sm:text-right">
            Disclaimer: This is a promotional landing page. Earnings are not guaranteed and depend on
            individual effort. Results may vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
