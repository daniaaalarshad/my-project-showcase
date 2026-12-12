import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  Briefcase,
  Code,
  Code2,
  Database,
  FileCode,
  Figma,
  GitBranch,
  Globe,
  Mail,
  MapPin,
  Palette,
  Server,
} from "lucide-react";
import { experience, personalInfo, skills } from "@/data/portfolioData";
import { EASE, Reveal } from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import TiltCard from "@/components/site/TiltCard";
import { cn } from "@/lib/utils";

const iconMap = { Code2, FileCode, Globe, Palette, Server, Database, GitBranch, Figma, Code };

const categoryLabels = { all: "All", frontend: "Frontend", backend: "Backend", tools: "Tools", other: "Other" };

const Intro = () => {
  const paragraphs = personalInfo.bio
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const facts = [
    { icon: MapPin, label: "Based in", value: personalInfo.location },
    { icon: Briefcase, label: "Experience", value: "5+ years" },
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 pt-36 md:pt-44">
      <SectionHeading page eyebrow="About me" title="Developer, learner," highlight="problem solver." />

      <div className="grid items-start gap-14 md:grid-cols-[5fr_7fr]">
        <Reveal delay={0.9} className="md:sticky md:top-28">
          <TiltCard max={8} className="rounded-[2rem]">
            <div className="border-gradient glow-primary relative overflow-hidden rounded-[2rem]">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.name}
                className="aspect-[4/5] w-full object-cover grayscale-[25%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -bottom-5 -right-3 rounded-2xl px-5 py-4 md:-right-8"
            >
              <p className="text-3xl font-bold text-gradient">5+</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                years building
              </p>
            </motion.div>
          </TiltCard>
        </Reveal>

        <div>
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i === 0 ? 1 : 0}>
                <p className={cn("leading-relaxed text-muted-foreground", i === 0 ? "text-xl text-foreground/90 md:text-2xl" : "text-lg")}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {facts.map(({ icon: Icon, label, value, href }, i) => {
              const content = (
                <>
                  <Icon size={18} className="mb-4 text-primary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="mt-1 break-words text-sm font-medium">{value}</p>
                </>
              );
              const classes = "glass group block h-full rounded-2xl p-5 transition-colors hover:border-primary/40";
              return (
                <Reveal key={label} delay={i * 0.08}>
                  {href ? (
                    <a href={href} className={classes}>{content}</a>
                  ) : (
                    <div className={classes}>{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/** Vertical timeline whose line draws itself as you scroll. */
const Timeline = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="mx-auto max-w-4xl px-6 pt-36">
      <SectionHeading eyebrow="Journey" title="Experience" highlight="so far" />
      <div ref={ref} className="relative pl-10 md:pl-14">
        <div className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 md:left-[15px]" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-primary to-accent md:left-[15px]"
        />
        <div className="space-y-10">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.05} className="relative">
              <span className="absolute -left-10 top-7 grid h-6 w-6 place-items-center rounded-full border border-primary/50 bg-background md:-left-14 md:h-8 md:w-8">
                <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_hsl(188_95%_55%)]" />
              </span>
              <TiltCard max={4} className="rounded-3xl">
                <div className="glass rounded-3xl p-7 transition-colors group-hover:border-primary/30">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{item.place}</span>
                  </div>
                  <h3 className="mb-2 text-2xl font-semibold tracking-tight">{item.role}</h3>
                  <p className="text-muted-foreground">{item.text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/** Skill tiles with category tabs; tiles shuffle smoothly when filtered. */
const SkillsBoard = () => {
  const categories = useMemo(() => ["all", ...new Set(skills.map((s) => s.category))], []);
  const [active, setActive] = useState("all");
  const visible = active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-36">
      <SectionHeading eyebrow="Toolbox" title="Skills &" highlight="technologies">
        The languages, frameworks and tools I reach for every day.
      </SectionHeading>

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "relative rounded-full px-5 py-2 text-sm transition-colors",
              active === cat ? "text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"
            )}
          >
            {active === cat && (
              <motion.span
                layoutId="skill-tab"
                className="absolute inset-0 rounded-full bg-gradient-primary"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{categoryLabels[cat] ?? cat}</span>
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {visible.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Code;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: i * 0.03, duration: 0.4, ease: EASE } }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              >
                <TiltCard max={16} className="h-full rounded-2xl">
                  <div className="glass flex h-full flex-col items-center rounded-2xl p-6 text-center transition-colors group-hover:border-primary/40">
                    <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:shadow-[0_0_30px_hsl(188_95%_55%/0.3)]">
                      <Icon size={26} className="text-primary" />
                    </div>
                    <p className="text-sm font-medium">{skill.name}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {categoryLabels[skill.category]}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

const About = () => (
  <>
    <Intro />
    <Timeline />
    <SkillsBoard />
  </>
);

export default About;
