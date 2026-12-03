
import { motion, useReducedMotion } from "framer-motion";

import {
  Target,
  SlidersHorizontal,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: Target,
    title: "Define your ambition.",
    description:
      "Choose a subject or career direction that you want to pursue.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Make it personal.",
    description:
      "Tell us your experience level, goals, available time and learning preferences.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Forge your roadmap.",
    description:
      "Receive a structured, AI-generated curriculum designed around your requirements.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <SectionHeading
          eyebrow="The process"
          title="From ambition to action."
          description="Three simple steps to create your personalized learning journey."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: reduceMotion ? 0 : index * 0.15,
                  duration: 0.6,
                }}
                className="
                  relative overflow-hidden rounded-2xl
                  border border-border bg-background p-8
                "
              >
                <span
                  className="
                    absolute right-5 top-3 font-display
                    text-7xl font-bold text-white/[0.035]
                  "
                >
                  {step.number}
                </span>

                <Icon size={32} className="mb-8 text-primary" />

                <h3 className="text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/create"
            className="
              inline-flex items-center gap-2
              font-semibold text-primary
              hover:text-primary-hover
            "
          >
            Create your first roadmap
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
