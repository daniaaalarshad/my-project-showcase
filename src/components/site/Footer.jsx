import { Link } from "react-router-dom";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { navLinks, personalInfo, socialLinks } from "@/data/portfolioData";
import { getLenis } from "./SmoothScroll";

const socialIcons = { Github, Linkedin };

const Footer = () => {
  const backToTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Let's build something <span className="text-gradient">great</span> together.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-5 inline-block font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {personalInfo.email}
          </a>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Pages
          </p>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm transition-colors hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Elsewhere
          </p>
          <ul className="space-y-2">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm transition-colors hover:text-primary"
                  >
                    {Icon && <Icon size={15} />}
                    {social.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 font-mono text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
          <button
            onClick={backToTop}
            className="group inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
