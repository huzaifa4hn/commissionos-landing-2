import { useEffect, useRef } from "react";
import { useModal } from "./ModalContext";

/**
 * Triggers the email popup once per session:
 *  - on desktop when the cursor leaves the viewport top (exit intent)
 *  - on touch devices after a dwell time fallback
 */
export default function ExitIntentPopup() {
  const { openModal } = useModal();
  const fired = useRef(false);

  useEffect(() => {
    const trigger = () => {
      if (fired.current) return;
      fired.current = true;
      openModal();
    };

    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0) trigger();
    };

    document.addEventListener("mouseout", onMouseOut);
    const fallback = setTimeout(trigger, 45000);

    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      clearTimeout(fallback);
    };
  }, [openModal]);

  return null;
}
