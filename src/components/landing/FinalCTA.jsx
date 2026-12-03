
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
      <div
        className="
          relative isolate overflow-hidden rounded-3xl
          border border-primary/20 bg-surface
          px-6 py-20 text-center
        "
      >
        <div className="grid-background absolute inset-0 -z-10" />

        <div
          className="
            absolute -bottom-40 left-1/2 -z-10
            h-96 w-96 -translate-x-1/2
            rounded-full bg-violet-600/30 blur-[100px]
          "
        />

        <Sparkles size={32} className="mx-auto mb-6 text-primary" />

        <h2
          className="
            font-display text-4xl font-semibold
            tracking-tight sm:text-6xl
          "
        >
          Your next chapter
          <span className="gradient-text block">
            starts here.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-muted">
          Stop wondering what to learn next.
          Build a structured path toward your goals.
        </p>

        <Link
          to="/create"
          className="
            mt-9 inline-flex items-center gap-3
            rounded-xl bg-primary px-7 py-4
            font-semibold text-background
            transition hover:bg-primary-hover
          "
        >
          Forge your roadmap
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
