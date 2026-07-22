import { useEffect, useState } from "react";
import { AFFILIATE_URL } from "@/lib/constants";
import { useModal } from "./ModalContext";
import { Icon } from "./ui";

/**
 * Sticky conversion layer.
 *  - Mobile: always-visible bottom bar (green VIP + blue buy).
 *  - Desktop: floating blue CTA that appears after scrolling.
 */
export default function StickyCTA() {
  const { openModal } = useModal();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="flex items-center gap-2 border-t border-white/10 bg-slate-950/90 p-2.5 backdrop-blur-xl">
          <button
            type="button"
            onClick={openModal}
            aria-label="Join VIP List"
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30 transition active:scale-95"
          >
            <Icon.Mail className="h-5 w-5" />
          </button>
          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-4 py-3 text-center text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition active:scale-[0.98]"
          >
            Get Instant Access
          </a>
        </div>
      </div>

      {/* Desktop floating CTA */}
      <div
        className={`fixed bottom-8 right-8 z-40 hidden transition-all duration-500 lg:block ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-2xl shadow-indigo-500/40 transition hover:-translate-y-0.5"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative flex items-center gap-2">
            <Icon.Rocket className="h-4 w-4" /> Get Instant Access
          </span>
        </a>
      </div>
    </>
  );
}
