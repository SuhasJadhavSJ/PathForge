
import { Link } from "react-router-dom";

import {
  Code2,
  ShieldCheck,
  BrainCircuit,
  Cloud,
  Database,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import { useFormStore } from "../../context/FormStore";

const domains = [
  {
    name: "Full Stack Development",
    description: "Frontend, backend and databases",
    icon: Code2,
    color: "#a78bfa",
  },
  {
    name: "Cybersecurity",
    description: "Security, networking and defense",
    icon: ShieldCheck,
    color: "#34d399",
  },
  {
    name: "Artificial Intelligence",
    description: "Machine learning and generative AI",
    icon: BrainCircuit,
    color: "#f472b6",
  },
  {
    name: "Cloud Computing",
    description: "Cloud infrastructure and DevOps",
    icon: Cloud,
    color: "#38bdf8",
  },
  {
    name: "Data Science",
    description: "Data analysis and visualization",
    icon: Database,
    color: "#fbbf24",
  },
  {
    name: "Mobile Development",
    description: "Android and cross-platform apps",
    icon: Smartphone,
    color: "#fb7185",
  },
];

export default function Domains() {
  const setField = useFormStore((state) => state.setField);

  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <SectionHeading
        eyebrow="Discover your direction"
        title="One platform. Endless paths."
        description="Start with a popular technology domain or create a roadmap around your own interests."
      />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {domains.map((domain) => {
          const Icon = domain.icon;

          return (
            <Link
              key={domain.name}
              to="/create"
              onClick={() => setField("subject", domain.name)}
              className="
                group flex items-center gap-4
                rounded-2xl border border-border
                bg-surface p-5 transition-all
                hover:-translate-y-1 hover:border-primary/40
              "
            >
              <div
                style={{
                  color: domain.color,
                  backgroundColor: `${domain.color}15`,
                }}
                className="
                  flex h-13 w-13 shrink-0
                  items-center justify-center rounded-xl
                "
              >
                <Icon size={24} />
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold">
                  {domain.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {domain.description}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="
                  shrink-0 text-muted transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-primary
                "
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
