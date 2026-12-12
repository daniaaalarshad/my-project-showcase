import { Reveal, SplitText } from "./Reveal";
import { cn } from "@/lib/utils";

/**
 * Eyebrow label + big animated title (+ optional intro text).
 * Use `page` for the top heading of a page (renders an h1 and plays on load).
 */
const SectionHeading = ({ eyebrow, title, highlight, children, page = false, className }) => {
  const Tag = page ? "h1" : "h2";
  const delay = page ? 0.7 : 0;

  return (
    <div className={cn("mb-14", className)}>
      <Reveal delay={delay}>
        <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
      </Reveal>
      <Tag
        className={cn(
          "font-bold leading-[0.95] tracking-tight",
          page ? "text-5xl sm:text-6xl md:text-8xl" : "text-4xl md:text-6xl"
        )}
      >
        <SplitText text={title} onView={!page} delay={delay + 0.05} />
        {highlight && (
          <>
            {" "}
            <SplitText
              text={highlight}
              wordClassName="text-gradient"
              onView={!page}
              delay={delay + 0.2}
            />
          </>
        )}
      </Tag>
      {children && (
        <Reveal delay={delay + 0.3}>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{children}</p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeading;
