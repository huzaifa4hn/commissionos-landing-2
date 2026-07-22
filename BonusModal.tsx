import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useModal } from "./ModalContext";
import { Icon } from "./ui";

// EXACT Brevo iframe — embedded verbatim via dangerouslySetInnerHTML
// so none of its HTML, attributes or inline styles are altered.
const BREVO_IFRAME = `<iframe width="540" height="305" src="https://c47c57f7.sibforms.com/v2/serve/MUIFAKRNvUe75AW0ega_SfETgEeXyHtGAhhYKUgkKf1kbl74VMMFaxduLXhssQZCYPOm7Ls_f2t4YHQU-C6tOqV6ifWU5B2FFkRgbVK1_gz8f5zNhKEPCaOnY13qUvX5Xe1i4NDGawKH3LrTHoZmr9yWX4wMcylUhQ12sQ94KOo9KwOsgMj9OfvcazhjZ0FLrMmC587ixz1xihiVsA==" frameborder="0" scrolling="auto" allowfullscreen style="display:block;margin-left:auto;margin-right:auto;max-width:100%;width:100%;height:420px;border:none;border-radius:12px;"></iframe>`;

export default function BonusModal() {
  const { open, closeModal } = useModal();

  // Lock body scroll + ESC to close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeModal]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Dark blurred backdrop — closes on outside click */}
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
            onClick={closeModal}
          />

          {/* Premium glassmorphism card */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Claim Your Free Bonus"
            className="relative w-full max-w-[560px] overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] shadow-2xl backdrop-blur-2xl"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-emerald-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />

            {/* Close (X) button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Icon.Close className="h-4 w-4" />
            </button>

            <div className="relative p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Icon.Gift className="h-4 w-4" /> Free Bonus Inside
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Claim Your{" "}
                <span className="bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">
                  Free Bonus
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Join the VIP list and get instant access to exclusive CPA marketing resources, AI tools
                &amp; launch alerts.
              </p>

              {/* Brevo iframe — embedded exactly as provided */}
              <div
                className="mt-6 overflow-hidden rounded-2xl"
                dangerouslySetInnerHTML={{ __html: BREVO_IFRAME }}
              />

              <p className="mt-4 text-center text-xs text-slate-500">
                🔒 Your info is safe. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
