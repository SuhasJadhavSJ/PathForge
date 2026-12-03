
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  BrainCircuit,
  Route,
  BookOpen,
  Compass,
  FileDown,
  Layers3,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const features = [
  {
    icon: BrainCircuit,
    title: "Intelligence meets ambition.",
    description:
      "Generate a learning curriculum tailored to your goals, experience, available time and preferred resources.",
    label: "AI GENERATION",
    size: "md:col-span-2",
  },
  {
    icon: Route,
    title: "Clarity over chaos.",
    description:
      "Break complex subjects into structured modules and manageable learning topics.",
    label: "STRUCTURED PATHS",
    size: "",
  },
  {
    icon: BookOpen,
    title: "Resources that matter.",
    description:
      "Discover suggested learning materials alongside your personalized curriculum.",
    label: "LEARNING RESOURCES",
    size: "",
  },
  {
    icon: Compass,
    title: "Explore new possibilities.",
    description:
      "Discover existing roadmaps and find inspiration for your next learning journey.",
    label: "DISCOVERY",
    size: "",
  },
  {
    icon: FileDown,
    title: "Take your path anywhere.",
    description:
      "Export your roadmap as a PDF and keep your learning plan accessible offline.",
    label: "PDF EXPORT",
    size: "",
  },
];

export default function Features() {
  const container = useRef(null);

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.from(".feature-card", {
        y: 55,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".feature-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="mx-auto max-w-7xl px-6 py-28 lg:px-10"
    >
      <SectionHeading
        eyebrow="Built for ambitious learners"
        title="Everything you need to move forward."
        description="Less time searching for what to learn. More time developing the skills that matter."
      />

      <div className="feature-grid mt-16 grid gap-5 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className={`
                feature-card group relative
                min-h-72 overflow-hidden rounded-2xl
                border border-border bg-surface p-8
                transition-colors hover:border-primary/40
                ${feature.size}
              `}
            >
              <div
                className="
                  pointer-events-none absolute
                  -right-24 -top-24 h-60 w-60
                  rounded-full bg-primary/10
                  opacity-0 blur-3xl transition-opacity
                  duration-500 group-hover:opacity-100
                "
              />

              <div
                className="
                  mb-10 flex h-13 w-13 items-center
                  justify-center rounded-xl
                  border border-primary/15
                  bg-primary/10 text-primary
                "
              >
                <Icon size={25} />
              </div>

              <span className="text-[10px] tracking-[0.2em] text-primary">
                {feature.label}
              </span>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                {feature.description}
              </p>

              {feature.size && (
                <Layers3
                  size={150}
                  strokeWidth={0.6}
                  className="
                    absolute -bottom-10 -right-8
                    hidden text-primary/10 sm:block
                  "
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
