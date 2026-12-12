import { Suspense, useState } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cursor from "./Cursor";
import SmoothScroll, { scrollToTopNow } from "./SmoothScroll";
import { navLinks, projects } from "@/data/portfolioData";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];

// Keeps the outgoing page on screen while it animates out.
const FrozenOutlet = () => {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
};

const pageLabel = (pathname) => {
  const project = projects.find((p) => pathname === `/projects/${p.slug}`);
  if (project) return project.title;
  return navLinks.find((l) => l.to === pathname)?.label ?? "Lost";
};

/**
 * Each page is wrapped in two curtains: one sweeps up to cover the old page
 * as it leaves, the other sweeps away to reveal the new page.
 */
const PageShell = ({ pathname }) => (
  <div className="relative">
    <motion.main
      className="relative z-10"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, y: -40, transition: { duration: 0.45, ease: CURTAIN_EASE } }}
    >
      <Suspense fallback={<div className="min-h-screen" />}>
        <FrozenOutlet />
      </Suspense>
      <Footer />
    </motion.main>

    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] origin-bottom bg-[hsl(240_14%_5%)]"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 0 }}
      exit={{ scaleY: 1 }}
      transition={{ duration: 0.55, ease: CURTAIN_EASE }}
    />
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] flex origin-top items-center justify-center bg-[hsl(240_14%_5%)]"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0, transition: { duration: 0.7, delay: 0.25, ease: CURTAIN_EASE } }}
      exit={{ scaleY: 0 }}
    >
      <motion.span
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, transition: { duration: 0.2, delay: 0.15 } }}
        className="font-mono text-sm uppercase tracking-[0.4em] text-primary"
      >
        {pageLabel(pathname)}
      </motion.span>
    </motion.div>
  </div>
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[85] h-[2px] origin-left bg-gradient-primary"
    />
  );
};

const Layout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />

      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid mask-fade-edges" />
        <div className="absolute -left-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-accent/10 blur-[120px]" />
      </div>
      <div aria-hidden className="noise z-[90]" />

      <Navbar />

      <AnimatePresence mode="wait" onExitComplete={scrollToTopNow}>
        <PageShell key={pathname} pathname={pathname} />
      </AnimatePresence>
    </>
  );
};

export default Layout;
