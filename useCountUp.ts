import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Animated count-up that triggers when the element scrolls into view.
 * Returns a ref to attach and the current animated value.
 */
export function useCountUp(target: number, duration = 2) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, target, duration]);

  return { ref, val };
}
