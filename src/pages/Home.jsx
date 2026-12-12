import { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MousePointerClick } from "lucide-react";
import { personalInfo, projects, skills } from "@/data/portfolioData";
import { EASE, Reveal, SplitText } from "@/components/site/Reveal";
import CtaButton from "@/components/site/CtaButton";
import SectionHeading from "@/components/site/SectionHeading";
import ProjectCard from "@/components/site/ProjectCard";
import CountUp from "@/components/site/CountUp";

// The 3D scene is the heaviest part of the site, so it loads on its own.
const HeroScene = lazy(() => import("@/components/three/HeroScene"));

const ROLES = [personalInfo.title, "Laravel & PHP Developer", "React & Vue.js Developer", "Problem Solver"];

const RotatingRole = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ROLES[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-block whitespace-nowrap text-foreground"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero = () => {
  const [glow, setGlow] = useState("#22d3ee");
  const [first, ...rest] = personalInfo.name.split(" ");
  const last = rest.pop() ?? "";
  const middle = rest.join(" ");

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center">
      {/* Colored backlight that follows the shape's color */}
      <div
        aria-hidden
        className="absolute right-[5%] top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full opacity-25 blur-[140px] transition-colors duration-1000 md:block"
        style={{ backgroundColor: glow }}
      />
      <Suspense
        fallback={
          <div className="absolute inset-0 grid place-items-center md:place-items-end">
            <div className="h-72 w-72 animate-pulse rounded-full bg-gradient-primary opacity-30 blur-3xl md:mr-[20%] md:mb-[30vh]" />
          </div>
        }
      >
        <HeroScene onColorChange={setGlow} />
      </Suspense>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent"
      />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32 md:pb-0">
        <div className="pointer-events-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
            className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for work · {personalInfo.location}
          </motion.div>

          <h1 className="mb-6 text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <SplitText text={[first, middle].filter(Boolean).join(" ")} delay={0.8} />
            <br />
            <SplitText text={last} delay={1} wordClassName="text-gradient" />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mb-4 text-xl text-muted-foreground md:text-2xl"
          >
            I'm a <RotatingRole />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8, ease: EASE }}
            className="mb-10 max-w-lg text-muted-foreground"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease: EASE }}
            className="flex flex-wrap gap-4"
          >
            <CtaButton to="/projects">
              View my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </CtaButton>
            <CtaButton to="/contact" variant="ghost">
              Let's talk
            </CtaButton>
          </motion.div>
        </div>
      </div>

      {/* Hints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-primary"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="pointer-events-none absolute bottom-8 right-8 z-10 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground lg:flex"
      >
        <MousePointerClick size={14} className="text-primary" /> Click the shape
      </motion.p>
    </section>
  );
};

const MarqueeRow = ({ items, reverse = false }) => (
  <div className="mask-fade-x flex overflow-hidden">
    <div
      className="animate-marquee flex shrink-0 items-center gap-8 pr-8"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className="text-4xl font-bold tracking-tight text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_hsl(225_10%_40%)] hover:text-primary hover:[-webkit-text-stroke:1px_transparent] md:text-6xl">
            {item}
          </span>
          <span className="text-2xl text-primary">✦</span>
        </span>
      ))}
    </div>
  </div>
);

const Marquee = () => (
  <section aria-label="Technologies" className="space-y-4 py-16">
    <MarqueeRow items={skills.slice(0, Math.ceil(skills.length / 2)).map((s) => s.name)} />
    <MarqueeRow items={skills.slice(Math.ceil(skills.length / 2)).map((s) => s.name)} reverse />
  </section>
);

const Featured = () => (
  <section className="mx-auto max-w-6xl px-6 py-24">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionHeading eyebrow="Selected work" title="Featured" highlight="projects" />
      <Reveal className="mb-14">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          All projects
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.slice(0, 3).map((project, i) => (
        <Reveal key={project.id} delay={i * 0.12} className="h-full">
          <ProjectCard project={project} index={i} />
        </Reveal>
      ))}
    </div>
  </section>
);

const Stats = () => {
  const stats = [
    { value: 5, suffix: "+", label: "Years of experience" },
    { value: projects.length, suffix: "", label: "Projects showcased" },
    { value: skills.length, suffix: "", label: "Technologies I use" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.1}>
            <div className="glass border-gradient rounded-3xl p-8">
              <p className="text-6xl font-bold tracking-tight text-gradient md:text-7xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

const CallToAction = () => (
  <section className="mx-auto max-w-6xl px-6 pt-24">
    <Reveal>
      <div className="glass border-gradient relative overflow-hidden rounded-[2.5rem] px-8 py-20 text-center md:py-28">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-60 mask-fade-edges" />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-primary opacity-20 blur-[100px]"
        />
        <div className="relative">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Have a project in mind?
          </p>
          <h2 className="mb-10 text-4xl font-bold tracking-tight md:text-7xl">
            <SplitText text="Let's make it" onView /> <SplitText text="real." onView delay={0.2} wordClassName="text-gradient" />
          </h2>
          <CtaButton to="/contact">
            Start a conversation <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </CtaButton>
        </div>
      </div>
    </Reveal>
  </section>
);

const Home = () => (
  <>
    <Hero />
    <Marquee />
    <Featured />
    <Stats />
    <CallToAction />
  </>
);

export default Home;
