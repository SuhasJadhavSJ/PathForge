
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import HeroRoadmap from "./HeroRoadmap";

gsap.registerPlugin(useGSAP);

export default function Hero() {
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

      const timeline = gsap.timeline();

      timeline
        .from(".hero-label", {
          y: 20,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          ".hero-line",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
          },
          "-=0.2"
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 25,
            duration: 0.6,
          },
          "-=0.5"
        )
        .from(
          ".hero-action",
          {
            opacity: 0,
            y: 20,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.3"
        )
        .from(
          ".hero-visual",
          {
            opacity: 0,
            scale: 0.94,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.8"
        );
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="
        relative isolate overflow-hidden
        border-b border-border
      "
    >
      <div className="grid-background absolute inset-0 -z-10 opacity-40" />

      <div
        className="
          absolute -left-60 -top-60 -z-10
          h-[600px] w-[600px]
          rounded-full bg-violet-600/10 blur-[130px]
        "
      />

      <div
        className="
          mx-auto grid min-h-[85vh] max-w-7xl
          items-center gap-16 px-6 py-24
          lg:grid-cols-2 lg:px-10
        "
      >
        <div>
          <div
            className="
              hero-label mb-8 inline-flex
              items-center gap-2 rounded-full
              border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium text-primary
            "
          >
            <Sparkles size={14} />
            The intelligent way to learn
          </div>

          <h1
            className="
              font-display text-5xl font-semibold
              leading-[1.08] tracking-[-0.055em]
              sm:text-6xl xl:text-[78px]
            "
          >
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block">
                Your future
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span className="hero-line block">
                isn't found.
              </span>
            </span>

            <span className="block overflow-hidden pb-3">
              <span className="hero-line gradient-text block">
                It's forged.
              </span>
            </span>
          </h1>

          <p
            className="
              hero-description mt-6 max-w-xl
              text-base leading-relaxed text-muted
              sm:text-lg
            "
          >
            Turn your ambition into a structured learning
            journey. Generate personalized AI roadmaps,
            discover the right resources, and take control
            of your career development.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/create"
              className="
                hero-action group inline-flex items-center
                gap-3 rounded-xl bg-primary px-7 py-4
                font-semibold text-background
                transition hover:bg-primary-hover
                hover:shadow-[0_0_35px_rgba(167,139,250,0.25)]
              "
            >
              Forge your path

              <ArrowUpRight
                size={20}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/explore"
              className="
                hero-action group inline-flex items-center
                gap-3 rounded-xl border border-border
                bg-surface px-6 py-4
                text-sm font-medium transition
                hover:border-primary/40
              "
            >
              Explore roadmaps

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="hero-action mt-8 flex flex-wrap gap-5 text-xs text-muted">
            <span>✦ Personalized curriculum</span>
            <span>✦ AI-powered generation</span>
          </div>
        </div>

        <div className="hero-visual">
          <HeroRoadmap />
        </div>
      </div>
    </section>
  );
}
