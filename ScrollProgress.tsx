import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the very top showing scroll progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
      aria-hidden="true"
    />
  );
}
