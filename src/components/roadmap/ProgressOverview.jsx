import { motion } from "framer-motion";

import {
  Target,
  CheckCircle2,
  Layers3,
  TrendingUp,
} from "lucide-react";

export default function ProgressOverview({
  progress,
  totalModules,
}) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (progress.percentage / 100) * circumference;

  return (
    <section className="mb-8 rounded-2xl border border-zinc-800 bg-[#111113] p-6">

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

        {/* Progress ring */}

        <div className="flex items-center gap-6">

          <div className="relative h-32 w-32 shrink-0">

            <svg
              viewBox="0 0 112 112"
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#27272a"
                strokeWidth="8"
              />

              <motion.circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#a78bfa"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={false}
                animate={{
                  strokeDashoffset: offset,
                }}
                transition={{ duration: 0.6 }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">
                {progress.percentage}%
              </span>

              <span className="text-xs text-zinc-500">
                Complete
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-violet-400">
              <TrendingUp size={15} />
              Learning progress
            </div>

            <h2 className="mt-3 text-xl font-semibold">
              Keep moving forward.
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Every completed topic brings you closer
              to your goal.
            </p>
          </div>
        </div>

        {/* Statistics */}

        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <CheckCircle2
              size={20}
              className="text-emerald-400"
            />

            <p className="mt-3 text-2xl font-semibold">
              {progress.completedCount}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Completed topics
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <Target
              size={20}
              className="text-violet-400"
            />

            <p className="mt-3 text-2xl font-semibold">
              {progress.totalTopics -
                progress.completedCount}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Remaining topics
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <Layers3
              size={20}
              className="text-sky-400"
            />

            <p className="mt-3 text-2xl font-semibold">
              {progress.completedModules}/{totalModules}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Completed modules
            </p>
          </div>

        </div>
      </div>

      <div className="mt-7 h-2 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          initial={false}
          animate={{
            width: `${progress.percentage}%`,
          }}
          transition={{ duration: 0.5 }}
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-violet-300"
        />
      </div>

    </section>
  );
}