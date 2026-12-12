import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";
import { cn } from "@/lib/utils";

/**
 * Rounded, magnetic call-to-action. Renders a router Link with `to`,
 * an external link with `href`, or a button otherwise.
 */
const CtaButton = ({ to, href, children, variant = "primary", className, ...rest }) => {
  const classes = cn(
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-[box-shadow,border-color] duration-300 disabled:opacity-60",
    variant === "primary"
      ? "bg-gradient-primary text-primary-foreground shadow-[0_0_30px_hsl(188_95%_55%/0.25)] hover:shadow-[0_0_50px_hsl(188_95%_55%/0.45)]"
      : "glass text-foreground hover:border-primary/50",
    className
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-out group-hover:translate-y-0",
          variant === "primary" ? "bg-white/25" : "bg-primary/10"
        )}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  let element;
  if (to) {
    element = (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  } else if (href) {
    element = (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {inner}
      </a>
    );
  } else {
    element = (
      <button className={classes} {...rest}>
        {inner}
      </button>
    );
  }

  return <Magnetic>{element}</Magnetic>;
};

export default CtaButton;
