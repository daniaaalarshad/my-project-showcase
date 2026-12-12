import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import CtaButton from "@/components/site/CtaButton";
import { EASE } from "@/components/site/Reveal";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
        data-text="404"
        className="glitch text-[9rem] font-bold leading-none tracking-tighter md:text-[14rem]"
      >
        404
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
      >
        <p className="mb-2 text-2xl font-semibold">This page drifted off into space.</p>
        <p className="mb-10 font-mono text-sm text-muted-foreground">
          Nothing lives at <span className="text-primary">{pathname}</span>
        </p>
        <CtaButton to="/">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Back home
        </CtaButton>
      </motion.div>
    </section>
  );
};

export default NotFound;
