import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Bot, Cloud, Mail, MapPin, Server, Sparkles, Terminal } from "lucide-react";

type IconProps = { className?: string };
const svg =
  (d: string) =>
  ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
const Github = svg(
  "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z",
);
const Linkedin = svg(
  "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z",
);
const Twitter = svg(
  "M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4Z",
);

const ease = [0.22, 1, 0.36, 1] as const;

const skills = [
  {
    icon: Server,
    title: "Backend & .NET Systems",
    text: "Scalable web APIs, microservices and robust backend services in C# and .NET, with clean architecture and SOLID principles.",
    span: "md:col-span-2",
  },
  {
    icon: Bot,
    title: "Multi-Agent AI Orchestration",
    text: "Cost-aware multi-agent workflows (Explorer, Planner, Builder) with optimized context windows, prompt routing and CLI tooling.",
    span: "",
  },
  {
    icon: Terminal,
    title: "Automation & Scripting",
    text: "Enterprise automation pipelines and batch utilities in PowerShell, Python and shell to streamline complex DevOps operations.",
    span: "",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    text: "CI/CD pipelines, Microsoft Azure / DevOps infrastructure management and secure backup strategies for the cloud.",
    span: "md:col-span-2",
  },
];

const projects = [
  {
    n: "01",
    title: "OpenCode Orchestrator Kit",
    tag: "AI · Agents",
    text: "A cost-aware, multi-agent orchestration framework for OpenCode CLI. Specialized explorer, planner and builder roles, with token budgets and model efficiency tracking.",
    href: "https://github.com/NicoGenti/opencode-orchestrator-kit",
    cta: "View repository",
    hue: "from-glow-1/40 to-glow-2/20",
  },
  {
    n: "02",
    title: "Azure DevOps Smart Backup",
    tag: ".NET · Azure",
    text: "High-performance console app that discovers and backs up Git repositories across Azure DevOps organizations, with robust error handling and scheduling.",
    href: "https://nicogenti.github.io/Smartbackup/",
    cta: "View project",
    hue: "from-glow-2/40 to-glow-3/20",
  },
  {
    n: "03",
    title: "SharePoint Online Backup Suite",
    tag: "PowerShell · M365",
    text: "Enterprise automation that systematically exports SharePoint Online site collections, document libraries and configuration state.",
    href: "https://nicogenti.github.io/SharePointBackup/",
    cta: "View project",
    hue: "from-glow-3/40 to-glow-1/20",
  },
  {
    n: "04",
    title: "R Automation & Batch Runtime",
    tag: "R · Linux",
    text: "Script orchestration suite for deploying and running statistical R batch workloads on Linux CentOS environments.",
    href: "https://nicogenti.github.io/AutomationRForCentOs7/",
    cta: "View project",
    hue: "from-glow-1/40 to-glow-3/20",
  },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const bg = useMotionTemplate`radial-gradient(400px circle at ${mx}px ${my}px, oklch(1 0 0 / 0.12), transparent 60%)`;
  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    ry.set((x / r.width - 0.5) * 8);
    rx.set(-(y / r.height - 0.5) * 8);
  }
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        if (reduce) return;
        rx.set(0);
        ry.set(0);
        mx.set(-200);
        my.set(-200);
      }}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`glass group relative overflow-hidden rounded-3xl ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      {children}
    </motion.div>
  );
}

const SHINE_KEY = "portfolio-text-shine";

function ShineToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    setOn(localStorage.getItem(SHINE_KEY) !== "off");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("no-shine", !on);
  }, [on]);
  function toggle() {
    const next = !on;
    setOn(next);
    localStorage.setItem(SHINE_KEY, next ? "on" : "off");
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Disable text glow" : "Enable text glow"}
      title={on ? "Disable text glow" : "Enable text glow"}
      className={`rounded-full p-2 transition-colors hover:bg-glass ${on ? "text-foreground" : "text-muted-foreground/50"}`}
    >
      <Sparkles className="size-4" />
    </button>
  );
}

function Nav() {
  const reduce = useReducedMotion();
  const links = [
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  return (
    <motion.header
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav className="glass flex items-center gap-1 rounded-full p-1.5 text-sm">
        <a href="#top" className="rounded-full px-4 py-2 font-display font-semibold">
          NG
        </a>
        {links.map(([l, h]) => (
          <a
            key={h}
            href={h}
            className="rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-glass hover:text-foreground sm:px-4"
          >
            {l}
          </a>
        ))}
        <ShineToggle />
      </nav>
    </motion.header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const words = ["Software", "Creator", "&", "Automation", "Engineer."];
  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center px-6"
    >
      <motion.div
        style={reduce ? undefined : { y, scale, opacity }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Nicolas Gentilucci · Ancona, Italy
        </motion.div>
        <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className={`mr-[0.22em] inline-block ${i >= 3 ? "text-gradient" : ""}`}
                initial={reduce ? false : { y: "110%", rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.5 + i * 0.09 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.2 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          Modern backend architectures in .NET / C#, agentic workflow orchestration and scalable
          cloud solutions.
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.4 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projects"
            className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            View featured projects
          </a>
          <a
            href="#about"
            className="glass rounded-full px-7 py-3.5 text-sm font-medium transition-transform hover:scale-105 active:scale-95"
          >
            Core skills
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="glass flex h-10 w-6 justify-center rounded-full pt-2">
          <motion.span
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={reduce ? undefined : { repeat: Infinity, duration: 2 }}
            className="h-2 w-1 rounded-full bg-foreground"
          />
        </div>
      </motion.div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

function Skills() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionTitle
        eyebrow="Technical expertise"
        title="Resilient software, by design."
        sub="System reliability, automated pipelines and AI agent orchestration."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className={s.span}>
            <GlassCard className="h-full p-8">
              <div className="glass mb-6 inline-flex size-12 items-center justify-center rounded-2xl">
                <s.icon className="size-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 flex justify-center">
        <a
          href="https://github.com/NicoGenti"
          target="_blank"
          rel="noopener noreferrer"
          className="glass group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
        >
          <Github className="size-4" /> Explore GitHub profile
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  return (
    <div ref={ref} className="sticky h-[80vh] min-h-[480px]" style={{ top: `${96 + i * 24}px` }}>
      <motion.div style={reduce ? undefined : { scale }} className="h-full origin-top">
        <GlassCard className="flex h-full flex-col justify-between bg-background/90 backdrop-blur-[48px]! sm:bg-background/70 sm:backdrop-blur-[24px]! p-8 sm:p-12">
          <div
            className={`pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-radial ${p.hue} blur-3xl`}
          />
          <div className="relative flex items-start justify-between gap-4">
            <span className="font-display text-7xl font-bold text-foreground/10 sm:text-9xl">
              {p.n}
            </span>
            <span className="glass shrink-0 rounded-full px-4 py-1.5 text-xs text-muted-foreground">
              {p.tag}
            </span>
          </div>
          <div className="relative max-w-2xl">
            <h3 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {p.title}
            </h3>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">{p.text}</p>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              {p.cta}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionTitle
        eyebrow="Featured projects"
        title="Built to automate."
        sub="Selected tools and frameworks — scroll through."
      />
      <div className="space-y-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.n} p={p} i={i} />
        ))}
      </div>
      <Reveal className="mt-24">
        <GlassCard className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-semibold">More open-source work</h3>
            <p className="mt-2 text-muted-foreground">
              Additional tools, API integrations and architecture prototypes on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/NicoGenti?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm"
          >
            All repositories <ArrowUpRight className="size-4" />
          </a>
        </GlassCard>
      </Reveal>
    </section>
  );
}

function Contact() {
  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/NicoGenti" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nicolas-gentilucci-24019699/",
    },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com/NicoGentilucci" },
  ];
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-32">
      <Reveal>
        <GlassCard className="p-8 text-center sm:p-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Get in touch
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-7xl">
            Let's build <span className="text-gradient">something great.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Open to technical collaboration, software development opportunities and architectural
            discussions.
          </p>
          <a
            href="mailto:nicolas.gentilucci@live.it"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <Mail className="size-4" /> nicolas.gentilucci@live.it
          </a>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground">
              <MapPin className="size-4" /> Ancona, Marche, Italy
            </span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="glass inline-flex size-10 items-center justify-center rounded-full transition-transform hover:scale-110"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </GlassCard>
      </Reveal>
      <p className="mt-12 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nicolas Gentilucci
      </p>
    </section>
  );
}

function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background [transform:translateZ(0)]">
      <div className="absolute -left-[10vw] -top-[10vh] size-[60vw] rounded-full bg-glow-1/40 blur-[120px]" />
      <div className="absolute -right-[15vw] top-[30vh] size-[55vw] rounded-full bg-glow-2/30 blur-[120px]" />
      <div className="absolute bottom-[-20vh] left-[20vw] size-[50vw] rounded-full bg-glow-3/25 blur-[120px]" />
    </div>
  );
}

function ScrollBar() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scaleX = reduce ? scrollYProgress : smooth;
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-glow-1 via-glow-2 to-glow-3"
    />
  );
}

export function Portfolio() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Background />
      <ScrollBar />
      <Nav />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
