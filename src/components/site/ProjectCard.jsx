import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "./TiltCard";

const ProjectCard = ({ project, index }) => {
  const shown = project.techStack.slice(0, 4);
  const more = project.techStack.length - shown.length;

  return (
    <TiltCard max={6} className="h-full rounded-3xl">
      <Link
        to={`/projects/${project.slug}`}
        data-cursor="View"
        className="glass border-gradient block h-full overflow-hidden rounded-3xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(240_12%_7%)] via-transparent to-transparent" />
          <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute right-4 top-4 grid h-10 w-10 scale-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground transition-transform duration-300 group-hover:scale-100">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="p-6">
          <h3 className="mb-2 text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mb-5 text-sm text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {shown.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {more > 0 && (
              <span className="rounded-full px-2.5 py-1 font-mono text-[11px] text-primary">
                +{more}
              </span>
            )}
          </div>
        </div>
      </Link>
    </TiltCard>
  );
};

export default ProjectCard;
