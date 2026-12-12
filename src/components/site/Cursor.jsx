import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A dot plus a trailing ring that follow the mouse. The ring grows over links
 * and buttons, and shows a label over elements with a data-cursor attribute.
 * Only shown on devices with a mouse.
 */
const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      const target = e.target.closest?.("a, button, [data-cursor], input, textarea");
      setHovering(Boolean(target));
      setLabel(target?.getAttribute("data-cursor") || "");
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 76 : hovering ? 52 : 34;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-primary" />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            scale: pressed ? 0.85 : 1,
            backgroundColor: label ? "hsl(188 95% 55% / 0.95)" : "hsl(188 95% 55% / 0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/60"
        >
          {label && (
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-primary-foreground">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default Cursor;
