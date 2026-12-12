import { useEffect } from "react";
import Lenis from "lenis";

let lenis = null;

/** The running Lenis instance, or null when smooth scrolling is off. */
export const getLenis = () => lenis;

/** Jump to the top of the page instantly (used between route changes). */
export const scrollToTopNow = () => {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
};

/** Turns on Lenis smooth scrolling, unless the visitor prefers reduced motion. */
const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let frame = requestAnimationFrame(function raf(time) {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
};

export default SmoothScroll;
