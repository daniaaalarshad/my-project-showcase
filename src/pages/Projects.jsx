import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/data/portfolioData";
import { EASE, Reveal } from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import ProjectCard from "@/components/site/ProjectCard";
import { cn } from "@/lib/utils";

// Filter chips. Only the ones that match at least one project are shown.
const FILTERS = ["Laravel", "React", "Next.js", "Node.js", "Tailwind", "PostgreSQL", "SQLite"];

const matches = (project, filter) =>
  filter === "All" ||
  project.techStack.some((tech) => tech.toLowerCase().includes(filter.toLowerCase()));

const Projects = () => {
  const [active, setActive] = useState("All");
  const filters = useMemo(
    () => ["All", ...FILTERS.filter((f) => projects.some((p) => matches(p, f)))],
    []
  );
  const visible = projects.filter((p) => matches(p, active));

  return (
    <section className="mx-auto max-w-6xl px-6 pt-36 md:pt-44">
      <SectionHeading page eyebrow="Work" title="Things I've" highlight="built.">
        A selection of projects I've designed and developed. Filter by technology, or open one for
        the details.
      </SectionHeading>

      <Reveal delay={1} className="mb-12 flex flex-wrap items-center gap-2">
        {filters.map((filter) => {
          const count = projects.filter((p) => matches(p, filter)).length;
          return (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm transition-colors",
                active === filter ? "text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"
              )}
            >
              {active === filter && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-gradient-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">
                {filter}
                <sup className="ml-1 font-mono text-[10px] opacity-70">{count}</sup>
              </span>
            </button>
          );
        })}
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease: EASE }}
              className="h-full"
            >
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
