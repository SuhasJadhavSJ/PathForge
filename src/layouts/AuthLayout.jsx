
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Logo from "../components/ui/Logo";
import HeroRoadmap from "../components/landing/HeroRoadmap";

export default function AuthLayout({
  title,
  description,
  children,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">

      {/* Left visual panel */}

      <section className="relative hidden overflow-hidden border-r border-border bg-[#100e17] p-12 lg:flex lg:flex-col">

        <div className="grid-background absolute inset-0 opacity-40" />

        <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />

        <div className="relative z-10">
          <Logo />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col justify-center py-16">

          <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles size={16} />
            Your ambition. Your path.
          </div>

          <h1 className="font-display text-5xl font-semibold leading-tight tracking-tight xl:text-6xl">
            Every ambition
            <span className="gradient-text block">
              deserves a path.
            </span>
          </h1>

          <p className="mb-10 mt-5 max-w-md leading-relaxed text-muted">
            Build the skills you need for the future
            you want. One structured learning journey
            at a time.
          </p>

          <HeroRoadmap />

        </div>

        <p className="relative z-10 text-xs text-muted">
          © {new Date().getFullYear()} PathForge.
        </p>

      </section>

      {/* Right authentication panel */}

      <section className="relative flex min-h-screen flex-col px-6 py-8 sm:px-12">

        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="lg:hidden">
            <Logo />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-16">

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 24 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >

            <h2 className="font-display text-4xl font-semibold tracking-tight">
              {title}
            </h2>

            <p className="mb-9 mt-3 text-sm leading-relaxed text-muted">
              {description}
            </p>

            {children}

          </motion.div>

        </div>

        <p className="text-center text-xs text-muted">
          Your learning journey starts here.
        </p>

      </section>

    </main>
  );
}
