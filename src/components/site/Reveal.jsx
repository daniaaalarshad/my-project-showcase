import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const EASE = [0.22, 1, 0.36, 1];

/** Fades, un-blurs and slides its children in when they scroll into view. */
export const Reveal = ({ children, delay = 0, y = 40, x = 0, className, as = "div" }) => {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y, x, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Component>
  );
};

/**
 * Splits text into words that slide up from behind a mask, one after another.
 * Plays on mount, or when scrolled into view with `onView`.
 */
export const SplitText = ({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  onView = false,
}) => {
  const words = text.split(" ");
  const play = onView
    ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-40px" } }
    : { animate: { y: "0%" } };

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom"
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: "110%" }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
            {...play}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
