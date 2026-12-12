import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolioData";
import { EASE, Reveal, SplitText } from "@/components/site/Reveal";
import CtaButton from "@/components/site/CtaButton";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  if (index === -1) return <NotFound />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");
  const hasLongText = project.longDescription && project.longDescription !== project.description;

  return (
    <article className="pt-32 md:pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal delay={0.6}>
          <Link
            to="/projects"
            className="group mb-12 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>
        </Reveal>

        <div className="mb-14 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <Reveal delay={0.7}>
              <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
                <span className="h-px w-8 bg-primary" />
                Project {number}
              </p>
            </Reveal>
            <h1 className="mb-6 text-5xl font-bold leading-[0.95] tracking-tight md:text-8xl">
              <SplitText text={project.title} delay={0.75} />
            </h1>
            <Reveal delay={1}>
              <p className="max-w-xl text-xl text-muted-foreground">{project.description}</p>
            </Reveal>
          </div>
          <Reveal delay={1.1} className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <CtaButton href={project.githubUrl} variant="ghost">
                <Github size={16} /> Source code
              </CtaButton>
            )}
            {project.liveUrl && (
              <CtaButton href={project.liveUrl}>
                Live site <ExternalLink size={16} />
              </CtaButton>
            )}
          </Reveal>
        </div>
      </div>

      {/* Hero image: wipes in, then drifts with scroll */}
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          ref={imageRef}
          initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
          transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
          className="border-gradient relative aspect-[16/9] overflow-hidden rounded-[2rem]"
        >
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ y: imageY, scale: 1.2 }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-6 pt-24 md:grid-cols-[3fr_2fr]">
        <div>
          <Reveal>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Overview</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-2xl leading-relaxed md:text-3xl">
              {hasLongText ? project.longDescription : project.description}
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Tech stack · {project.techStack.length}
            </p>
          </Reveal>
          <ul className="divide-y divide-white/5 border-y border-white/5">
            {project.techStack.map((tech, i) => (
              <Reveal as="li" key={tech} delay={i * 0.05} y={20}>
                <div className="group flex items-center gap-4 py-3.5 transition-colors hover:text-primary">
                  <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-2">{tech}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* Next project */}
      {projects.length > 1 && (
        <div className="mx-auto max-w-6xl px-6 pt-32">
          <Reveal>
            <Link
              to={`/projects/${next.slug}`}
              data-cursor="Next"
              className="glass border-gradient group relative block overflow-hidden rounded-[2rem] p-10 md:p-14"
            >
              <img
                src={next.image}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-20"
              />
              <div className="relative flex items-center justify-between gap-6">
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Next project
                  </p>
                  <p className="text-4xl font-bold tracking-tight transition-colors group-hover:text-gradient md:text-6xl">
                    {next.title}
                  </p>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground transition-transform duration-500 group-hover:-rotate-45 md:h-20 md:w-20">
                  <ArrowRight size={24} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      )}
    </article>
  );
};

export default ProjectDetail;
