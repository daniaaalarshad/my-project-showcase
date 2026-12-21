import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { personalInfo, socialLinks } from "@/data/portfolioData";
import { EASE, Reveal } from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import CtaButton from "@/components/site/CtaButton";
import Magnetic from "@/components/site/Magnetic";
import { cn } from "@/lib/utils";

const socialIcons = { Github, Linkedin };

/** Live local time in Oslo. */
const useOsloTime = () => {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Oslo",
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

/** Text field whose label floats up when focused or filled. */
const Field = ({ id, label, textarea = false, ...props }) => {
  const Component = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Component
        id={id}
        name={id}
        placeholder=" "
        className={cn(
          "peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 pb-3 pt-7 text-base outline-none transition-all duration-300",
          "focus:border-primary/60 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_hsl(188_95%_55%/0.1)]",
          textarea && "min-h-[11rem] resize-none",
        )}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-2.5 font-mono text-[10px] uppercase tracking-widest text-primary transition-all duration-200 peer-placeholder-shown:top-5 peer-placeholder-shown:font-sans peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-muted-foreground peer-focus:top-2.5 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  );
};

const Contact = () => {
  const { toast } = useToast();
  const time = useOsloTime();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        "service_1so68jc",
        "template_w2kq0ip",
        { from_name: form.name, from_email: form.email, message: form.message },
        "MX3cXD-jz55ZxdYrJ",
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("idle");
      toast({
        title: "Failed to send",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pt-36 md:pt-44">
      <SectionHeading
        page
        eyebrow="Contact"
        title="Let's build something"
        highlight="together."
      >
        Have a project in mind or just want to chat? I'm open to freelance work
        and full-time roles.
      </SectionHeading>

      <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        {/* Details */}
        <div className="space-y-4">
          <Reveal delay={1}>
            <div className="glass border-gradient rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  Email
                </span>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="block break-all text-lg font-medium transition-colors hover:text-primary"
              >
                {personalInfo.email}
              </a>
              <button
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-xs transition-colors hover:border-primary/50 hover:text-primary"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy address"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </Reveal>

          <Reveal delay={1.1}>
            <div className="glass rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3 text-muted-foreground">
                <MapPin size={18} className="text-primary" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  Location
                </span>
              </div>
              <p className="text-lg font-medium">{personalInfo.location}</p>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                Local time <span className="text-foreground">{time}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={1.2} className="flex gap-3 pt-2">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <Magnetic key={social.name} strength={0.5}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="glass grid h-14 w-14 place-items-center rounded-full transition-all hover:border-primary/50 hover:text-primary hover:shadow-[0_0_30px_hsl(188_95%_55%/0.3)]"
                  >
                    {Icon && <Icon size={20} />}
                  </a>
                </Magnetic>
              );
            })}
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={1.1}>
          <div className="glass border-gradient relative overflow-hidden rounded-[2rem] p-6 md:p-10">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 12,
                      delay: 0.15,
                    }}
                    className="mb-6 grid h-20 w-20 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-[0_0_60px_hsl(188_95%_55%/0.5)]"
                  >
                    <Check size={36} strokeWidth={3} />
                  </motion.div>
                  <h2 className="mb-2 text-3xl font-bold">Message sent!</h2>
                  <p className="mb-8 text-muted-foreground">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                  <CtaButton variant="ghost" onClick={() => setStatus("idle")}>
                    Send another
                  </CtaButton>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <Field
                      id="email"
                      label="Your email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Field
                    id="message"
                    label="Tell me about your project"
                    textarea
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                  <div className="flex items-center justify-between gap-4 pt-2">
                    <p className="hidden font-mono text-xs text-muted-foreground sm:block">
                      Usually replies within a day
                    </p>
                    <CtaButton type="submit" disabled={status === "sending"}>
                      {status === "sending" ? (
                        <>
                          Sending
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="inline-block h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                          />
                        </>
                      ) : (
                        <>
                          Send message
                          <Send
                            size={16}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </CtaButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
