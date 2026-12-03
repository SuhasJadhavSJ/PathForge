
import { motion, useReducedMotion } from "framer-motion";

import {
  Target,
  BookOpen,
  Code2,
  Layers3,
  Trophy,
  Sparkles,
} from "lucide-react";

const nodes = [
  {
    title: "Define your goal",
    description: "Your career objective",
    icon: Target,
    position: "col-span-2",
  },
  {
    title: "Foundations",
    description: "Core knowledge",
    icon: BookOpen,
    position: "",
  },
  {
    title: "Specialization",
    description: "Technical skills",
    icon: Code2,
    position: "",
  },
  {
    title: "Build projects",
    description: "Practical experience",
    icon: Layers3,
    position: "col-span-2",
  },
  {
    title: "Career ready",
    description: "Your destination",
    icon: Trophy,
    position: "col-span-2",
  },
];

export default function HeroRoadmap() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="
        relative overflow-hidden rounded-3xl
        border border-white/10 bg-surface
        p-5 sm:p-8
      "
    >
      <div className="grid-background absolute inset-0 opacity-60" />

      <div
        className="
          absolute left-1/2 top-1/2 h-80 w-80
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-violet-600/15 blur-[100px]
        "
      />

      <div className="relative mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-primary" />

          <span className="text-xs font-medium text-muted">
            ROADMAP PREVIEW
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success" />

          <span className="text-xs text-muted">
            Example
          </span>
        </div>
      </div>

      <div className="relative grid grid-cols-2 gap-x-4 gap-y-10">

        {/* Connecting lines */}

        <svg
          viewBox="0 0 400 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <motion.path
            d="
              M200 40
              V100
              H100
              V150
              M200 100
              H300
              V150
              M100 180
              V220
              H200
              V270
              M300 180
              V220
              H200
              M200 290
              V390
            "
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduceMotion ? 0 : 2.5 }}
          />
        </svg>

        {nodes.map((node, index) => {
          const Icon = node.icon;

          return (
            <motion.div
              key={node.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : 0.3 + index * 0.2,
                duration: 0.5,
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              className={`
                relative z-10 mx-auto w-full max-w-52
                rounded-xl border border-primary/25
                bg-[#14121c] p-3
                transition-colors hover:border-primary
                ${node.position}
              `}
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-lg bg-primary/10 text-primary
                  "
                >
                  <Icon size={18} />
                </div>

                <div>
                  <h3 className="text-xs font-semibold sm:text-sm">
                    {node.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-muted">
                    {node.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div
        className="
          relative mt-8 flex items-center gap-2
          border-t border-white/5 pt-5
          text-xs text-muted
        "
      >
        <Sparkles size={14} className="text-primary" />
        A structured path from ambition to achievement.
      </div>
    </div>
  );
}
