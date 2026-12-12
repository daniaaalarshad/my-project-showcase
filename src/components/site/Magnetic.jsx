import { useRef } from "react";
import { motion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/** Pulls its child toward the mouse while hovered, then springs back. */
const Magnetic = ({ children, strength = 0.35, className }) => {
  const ref = useRef(null);
  const spring = { stiffness: 220, damping: 15, mass: 0.3 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
