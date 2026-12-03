import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  BrainCircuit,
  Waypoints,
  Target,
  Layers3,
  ChartNoAxesCombined,
  ShieldCheck,
  Database,
  Server,
  Monitor,
  Sparkles,
  BookOpen,
  LockKeyhole,
  Code2,
  Workflow,
  Fingerprint,
  FileDown,
  CheckCircle2,
  Globe,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-powered personalization",
    description:
      "Generate structured learning paths based on your goals, experience, available time and resource preferences.",
    color: "text-violet-400",
    background: "bg-violet-500/10",
  },
  {
    icon: Waypoints,
    title: "Interactive learning paths",
    description:
      "Navigate your curriculum through an interactive roadmap with individual modules, topics and learning resources.",
    color: "text-sky-400",
    background: "bg-sky-500/10",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Learning analytics",
    description:
      "Track completed topics, module completion and overall learning progress through a personalized dashboard.",
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    icon: Target,
    title: "Goal-oriented learning",
    description:
      "Build a learning strategy aligned with your career objectives instead of following a generic curriculum.",
    color: "text-amber-400",
    background: "bg-amber-500/10",
  },
  {
    icon: FileDown,
    title: "Portable roadmaps",
    description:
      "Export your structured curriculum as a PDF and continue learning outside the platform.",
    color: "text-pink-400",
    background: "bg-pink-500/10",
  },
  {
    icon: Globe,
    title: "Explore learning paths",
    description:
      "Discover curated public roadmaps across development, cybersecurity, cloud computing and artificial intelligence.",
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
  },
];

const technologies = [
  {
    category: "Frontend",
    icon: Monitor,
    description:
      "Responsive interfaces and interactive experiences.",
    tools: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "GSAP",
      "Framer Motion",
      "React Flow",
      "Recharts",
    ],
  },
  {
    category: "Backend",
    icon: Server,
    description:
      "RESTful APIs and application business logic.",
    tools: [
      "Node.js",
      "Express.js",
      "JWT",
      "bcrypt",
      "AJV",
      "Helmet",
    ],
  },
  {
    category: "Database",
    icon: Database,
    description:
      "Persistent user data and learning progress.",
    tools: [
      "MongoDB",
      "MongoDB Atlas",
      "Mongoose",
    ],
  },
  {
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    description:
      "Personalized curriculum generation.",
    tools: [
      "Google Gemini",
      "Prompt Engineering",
      "JSON Validation",
    ],
  },
];

const securityFeatures = [
  {
    icon: Fingerprint,
    title: "JWT authentication",
    description:
      "Protected API endpoints require valid, signed authentication tokens.",
  },
  {
    icon: LockKeyhole,
    title: "Password hashing",
    description:
      "Passwords are hashed using bcrypt before database storage.",
  },
  {
    icon: ShieldCheck,
    title: "Access control",
    description:
      "Ownership checks restrict access to private roadmaps and learning progress.",
  },
  {
    icon: Zap,
    title: "API rate limiting",
    description:
      "Request limits help mitigate authentication abuse and excessive AI generation.",
  },
  {
    icon: Code2,
    title: "Schema validation",
    description:
      "Incoming roadmap requests and AI-generated responses are validated using AJV.",
  },
  {
    icon: Server,
    title: "API hardening",
    description:
      "Security headers, restricted browser origins and request size limits provide additional protection.",
  },
];

const workflow = [
  {
    number: "01",
    icon: Target,
    title: "Define your goals",
    description:
      "Choose your domain, experience, timeline and learning preferences.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Generate your roadmap",
    description:
      "Gemini transforms your requirements into a structured curriculum.",
  },
  {
    number: "03",
    icon: Waypoints,
    title: "Explore your path",
    description:
      "Navigate modules, learning objectives and recommended resources.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Track your progress",
    description:
      "Complete topics, resume learning and monitor your development.",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
      {children}
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 25 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ArchitectureNode({
  icon: Icon,
  title,
  description,
  color,
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-5 text-center transition hover:border-violet-500/40">

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
        <Icon size={24} className={color} />
      </div>

      <h3 className="mt-4 text-sm font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-relaxed text-zinc-500">
        {description}
      </p>

    </div>
  );
}

export default function About() {
  return (
    <main className="overflow-hidden bg-[#09090b] text-zinc-100">

      {/* HERO */}

      <section className="relative overflow-hidden border-b border-zinc-800">

        <div className="grid-background absolute inset-0 opacity-40" />

        <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:py-36">

          <Reveal>

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
              <Waypoints size={15} />
              The idea behind PathForge
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">

              Learning should have
              <br />

              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                direction.
              </span>

            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">

              PathForge is an AI-powered learning platform
              designed to transform scattered information into
              structured, personalized and actionable career
              development roadmaps.

            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/create"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-400 px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-violet-300"
              >
                <Sparkles size={18} />
                Create your roadmap
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/50 px-6 py-3.5 text-sm font-medium transition hover:border-violet-400"
              >
                Explore roadmaps
                <ArrowRight size={17} />
              </Link>

            </div>

          </Reveal>

        </div>

      </section>

      {/* PROBLEM AND SOLUTION */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          <Reveal>

            <SectionLabel>Why PathForge exists</SectionLabel>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">

              Too much information.
              <br />

              <span className="text-zinc-500">
                Too little direction.
              </span>

            </h2>

            <p className="mt-6 leading-relaxed text-zinc-400">

              Learning a new technology often begins with
              searching through tutorials, courses, documentation
              and videos. The difficulty is not always finding
              information, but knowing what to learn, in which
              order and how to measure progress.

            </p>

            <p className="mt-5 leading-relaxed text-zinc-400">

              PathForge addresses this problem by combining
              AI-generated curricula with interactive visualization
              and persistent learning progress.

            </p>

          </Reveal>

          <Reveal delay={0.1}>

            <div className="rounded-3xl border border-zinc-800 bg-[#111113] p-7">

              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Traditional learning
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">

                {[
                  "Random tutorials",
                  "Scattered resources",
                  "Unclear priorities",
                  "No progress tracking",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-xs text-zinc-400"
                  >
                    {item}
                  </div>
                ))}

              </div>

              <div className="flex justify-center py-6">

                <div className="rounded-full border border-violet-500/30 bg-violet-500/10 p-3">
                  <Waypoints
                    size={25}
                    className="text-violet-400"
                  />
                </div>

              </div>

              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">

                <p className="text-xs uppercase tracking-widest text-violet-400">
                  The PathForge approach
                </p>

                <div className="mt-5 space-y-4">

                  {[
                    "Personalized learning objectives",
                    "Structured curriculum",
                    "Relevant learning resources",
                    "Measurable learning progress",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-zinc-300"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-emerald-400"
                      />
                      {item}
                    </div>
                  ))}

                </div>

              </div>

            </div>

          </Reveal>

        </div>

      </section>

      {/* FEATURES */}

      <section className="border-y border-zinc-800 bg-[#0c0c0e]">

        <div className="mx-auto max-w-7xl px-6 py-24">

          <Reveal className="mx-auto max-w-3xl text-center">

            <SectionLabel>Platform capabilities</SectionLabel>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Everything you need to
              <span className="text-violet-400">
                {" "}learn with purpose.
              </span>
            </h2>

            <p className="mt-5 leading-relaxed text-zinc-400">
              A connected learning experience from initial
              planning to measurable progress.
            </p>

          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal
                  key={feature.title}
                  delay={(index % 3) * 0.08}
                  className="h-full"
                >

                  <div className="group h-full rounded-2xl border border-zinc-800 bg-[#111113] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/30">

                    <div
                      className={`inline-flex rounded-xl p-3 ${feature.background}`}
                    >
                      <Icon
                        size={25}
                        className={feature.color}
                      />
                    </div>

                    <h3 className="mt-6 text-xl font-semibold">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {feature.description}
                    </p>

                  </div>

                </Reveal>
              );
            })}

          </div>

        </div>

      </section>

      {/* WORKFLOW */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <Reveal>

          <SectionLabel>Learning workflow</SectionLabel>

          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            From ambition to action.
          </h2>

        </Reveal>

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          <div className="absolute left-0 right-0 top-8 hidden border-t border-dashed border-violet-500/30 lg:block" />

          {workflow.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={index * 0.08}
              >

                <div className="relative h-full rounded-2xl border border-zinc-800 bg-[#111113] p-6">

                  <div className="flex items-center justify-between">

                    <div className="rounded-xl bg-violet-500/10 p-3">
                      <Icon
                        size={23}
                        className="text-violet-400"
                      />
                    </div>

                    <span className="text-3xl font-semibold text-zinc-700">
                      {step.number}
                    </span>

                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>

                </div>

              </Reveal>
            );
          })}

        </div>

      </section>

      {/* SYSTEM ARCHITECTURE */}

      <section className="border-y border-zinc-800 bg-[#0c0c0e]">

        <div className="mx-auto max-w-7xl px-6 py-24">

          <Reveal className="text-center">

            <SectionLabel>Under the hood</SectionLabel>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Built with a modular architecture.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400">
              A separated frontend, REST API, database and AI
              generation layer keep application responsibilities
              organized and maintainable.
            </p>

          </Reveal>

          <Reveal className="mx-auto mt-14 max-w-3xl">

            <div className="grid-background rounded-3xl border border-zinc-800 bg-[#09090b] p-5 md:p-10">

              <div className="mx-auto max-w-sm">

                <ArchitectureNode
                  icon={Monitor}
                  title="React application"
                  description="UI · State management · Visualization"
                  color="text-sky-400"
                />

              </div>

              <div className="flex flex-col items-center py-3">

                <div className="h-7 w-px bg-violet-500/50" />

                <span className="rounded-full border border-zinc-800 bg-[#111113] px-3 py-1 text-[10px] text-zinc-400">
                  REST API · JSON · JWT
                </span>

                <div className="h-7 w-px bg-violet-500/50" />

              </div>

              <div className="mx-auto max-w-sm">

                <ArchitectureNode
                  icon={ShieldCheck}
                  title="Security middleware"
                  description="Authentication · Validation · Rate limiting"
                  color="text-emerald-400"
                />

              </div>

              <div className="mx-auto h-10 w-px bg-violet-500/50" />

              <div className="mx-auto max-w-sm">

                <ArchitectureNode
                  icon={Server}
                  title="Express API"
                  description="Controllers · Business logic · Authorization"
                  color="text-violet-400"
                />

              </div>

              <div className="relative mx-auto h-12 w-1/2">

                <div className="absolute left-1/2 top-0 h-6 w-px bg-violet-500/50" />

                <div className="absolute left-0 right-0 top-6 h-px bg-violet-500/50" />

                <div className="absolute bottom-0 left-0 h-6 w-px bg-violet-500/50" />

                <div className="absolute bottom-0 right-0 h-6 w-px bg-violet-500/50" />

              </div>

              <div className="grid grid-cols-2 gap-4">

                <ArchitectureNode
                  icon={Database}
                  title="MongoDB Atlas"
                  description="Users · Roadmaps · Progress"
                  color="text-emerald-400"
                />

                <ArchitectureNode
                  icon={BrainCircuit}
                  title="Google Gemini"
                  description="AI-generated structured curricula"
                  color="text-violet-400"
                />

              </div>

            </div>

          </Reveal>

        </div>

      </section>

      {/* TECHNOLOGY STACK */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <Reveal>

          <SectionLabel>Technology stack</SectionLabel>

          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Modern tools.
            <span className="text-violet-400">
              {" "}Purposeful engineering.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Technologies selected for responsive interfaces,
            structured data management and AI integration.
          </p>

        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">

          {technologies.map((technology, index) => {
            const Icon = technology.icon;

            return (
              <Reveal
                key={technology.category}
                delay={(index % 2) * 0.1}
              >

                <div className="h-full rounded-2xl border border-zinc-800 bg-[#111113] p-7">

                  <div className="flex items-center gap-4">

                    <div className="rounded-xl bg-violet-500/10 p-3">

                      <Icon
                        size={25}
                        className="text-violet-400"
                      />

                    </div>

                    <div>

                      <h3 className="text-lg font-semibold">
                        {technology.category}
                      </h3>

                      <p className="mt-1 text-xs text-zinc-500">
                        {technology.description}
                      </p>

                    </div>

                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">

                    {technology.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-300"
                      >
                        {tool}
                      </span>
                    ))}

                  </div>

                </div>

              </Reveal>
            );
          })}

        </div>

      </section>

      {/* SECURITY */}

      <section className="border-y border-zinc-800 bg-[#0c0c0e]">

        <div className="mx-auto max-w-7xl px-6 py-24">

          <Reveal className="max-w-3xl">

            <SectionLabel>Security and privacy</SectionLabel>

            <div className="mb-6 inline-flex rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">

              <ShieldCheck
                size={35}
                className="text-emerald-400"
              />

            </div>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Security is part of the design.
            </h2>

            <p className="mt-5 leading-relaxed text-zinc-400">
              PathForge incorporates multiple application-level
              security controls to protect user accounts, restrict
              unauthorized access and validate incoming data.
            </p>

          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal
                  key={feature.title}
                  delay={(index % 3) * 0.07}
                >

                  <div className="h-full rounded-2xl border border-zinc-800 bg-[#111113] p-6">

                    <Icon
                      size={24}
                      className="text-emerald-400"
                    />

                    <h3 className="mt-5 text-lg font-semibold">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {feature.description}
                    </p>

                  </div>

                </Reveal>
              );
            })}

          </div>

          <p className="mt-8 text-xs leading-relaxed text-zinc-500">
            PathForge is a portfolio application. AI-generated
            recommendations may contain inaccuracies, and
            application security controls do not eliminate every
            potential security risk.
          </p>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <Reveal>

          <div className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-[#111113] px-6 py-20 text-center">

            <div className="grid-background absolute inset-0 opacity-30" />

            <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

            <div className="relative">

              <Waypoints
                size={45}
                className="mx-auto text-violet-400"
              />

              <h2 className="mt-7 text-4xl font-semibold tracking-tight md:text-6xl">
                Your journey.
                <br />

                <span className="text-violet-400">
                  Your roadmap.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-zinc-400">
                Stop wondering what to learn next.
                Build a structured path toward your goals.
              </p>

              <Link
                to="/create"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-400 px-7 py-4 text-sm font-semibold text-black transition hover:bg-violet-300"
              >
                Start building your future
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>

        </Reveal>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-zinc-800">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-8">

          <Link
            to="/"
            className="flex items-center gap-2 font-semibold"
          >
            <Waypoints
              size={22}
              className="text-violet-400"
            />
            pathforge.
          </Link>

          <p className="text-xs text-zinc-500">
            AI-powered learning and career development.
          </p>

          <div className="flex gap-5 text-xs text-zinc-400">

            <Link to="/explore" className="hover:text-white">
              Explore
            </Link>

            <Link to="/create" className="hover:text-white">
              Create
            </Link>

            <a
              href="https://github.com/SuhasJadhavSJ/PathForge"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>

          </div>

        </div>

      </footer>

    </main>
  );
}