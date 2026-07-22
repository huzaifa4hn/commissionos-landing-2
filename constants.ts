// Central brand & conversion constants for CommissionOS

export const AFFILIATE_URL = "https://warriorplus.com/o2/a/wgqw1qh/0";

export const BRAND = {
  name: "CommissionOS",
  tagline: "AI-Powered Commission Business System",
  price: 27,
  guarantee: "30-Day Money-Back Guarantee",
  copyright: "© 2026 The Profit Engines. All Rights Reserved.",
} as const;

// TYPE 1 — WarriorPlus blue CTA copy
export const CTA_COPY = {
  hero: "GET INSTANT ACCESS",
  showcase: "See Everything Inside",
  benefits: "Start Building Today",
  pricing: "Launch My CPA Business",
  final: "Launch My CPA Business",
  howItWorks: "Unlock CommissionOS",
  faq: "Get Instant Access",
} as const;

// TYPE 2 — Email capture green CTA copy
export const EMAIL_CTA_COPY = {
  vip: "Join FREE VIP List",
  testimonials: "Get Free CPA Tips",
  bonus: "Claim My Free Bonuses",
  emailList: "Notify Me First",
  faq: "Join Our VIP Bonus Club",
  final: "Join VIP Email List",
  footer: "Subscribe Free",
  vipCommunity: "Join FREE VIP Community",
} as const;

// Brevo form placeholder (exact text required by brief)
export const BREVO_PLACEHOLDER = "PASTE BREVO HTML FORM HERE";

// Contact page info
export const CONTACT = {
  email: "support@commissionos.com",
  responseTime: "24 hours",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  youtube: "https://youtube.com/",
  telegram: "https://t.me/",
} as const;

// Editable legal / footer links (placeholders — replace with real URLs)
export const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Contact Us", href: "#/contact" },
  { label: "Affiliate Disclosure", href: "#" },
  { label: "Disclaimer", href: "#" },
] as const;

// Smooth scroll offset for anchor nav
export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Bonuses", href: "#bonuses" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;
