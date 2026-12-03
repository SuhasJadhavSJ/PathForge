import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Clock,
  Layers3,
  Trash2,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

import {
  calculateProgress,
} from "../../utils/roadmapProgress";

export default function SavedRoadmapCard({
  roadmap,
  index = 0,
  onDelete,
}) {
  const data = roadmap.roadmapJSON || {};

  const modules = data.modules || [];

  const progress = calculateProgress(
    modules,
    roadmap.completedTopics || []
  );

  const isCompleted =
    progress.totalTopics > 0 &&
    progress.completedCount === progress.totalTopics;

  let status = "Not started";

  if (isCompleted) {
    status = "Completed";
  } else if (progress.completedCount > 0) {
    status = "In progress";
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(index * 0.06, 0.3),
      }}
      className="group flex flex-col rounded-2xl border border-zinc-800 bg-[#111113] p-5 transition hover:border-violet-500/30"
    >

      <div className="flex items-center justify-between">

        <div className="rounded-xl bg-violet-500/10 p-3">

          {isCompleted ? (
            <CheckCircle2
              size={22}
              className="text-emerald-400"
            />
          ) : (
            <Layers3
              size={22}
              className="text-violet-400"
            />
          )}

        </div>

        {onDelete && (
          <button
            type="button"
            aria-label={`Delete ${data.title || "roadmap"}`}
            onClick={() => onDelete(roadmap)}
            className="rounded-lg p-2 text-zinc-600 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 size={17} />
          </button>
        )}

      </div>

      <div className="mt-5">

        <p className="text-xs text-violet-400">
          {roadmap.subject}
        </p>

        <h3 className="mt-2 line-clamp-2 min-h-12 text-lg font-semibold leading-snug">
          {data.title || roadmap.subject}
        </h3>

      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-500">

        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {data.duration || "Flexible"}
        </span>

        <span className="flex items-center gap-1.5">
          <Layers3 size={14} />
          {modules.length} modules
        </span>

        <span className="flex items-center gap-1.5">
          <BookOpen size={14} />
          {progress.totalTopics} topics
        </span>

      </div>

      <div className="mt-6">

        <div className="mb-2 flex justify-between text-xs">

          <span
            className={
              isCompleted
                ? "text-emerald-400"
                : "text-zinc-400"
            }
          >
            {status}
          </span>

          <span className="font-medium text-zinc-300">
            {progress.percentage}%
          </span>

        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">

          <div
            className={`h-full rounded-full transition-all duration-500
              ${
                isCompleted
                  ? "bg-emerald-400"
                  : "bg-violet-400"
              }`}
            style={{
              width: `${progress.percentage}%`,
            }}
          />

        </div>

        <p className="mt-2 text-xs text-zinc-600">
          {progress.completedCount} of{" "}
          {progress.totalTopics} topics completed
        </p>

      </div>

      <div className="mt-auto pt-6">

        <Link
          to={`/roadmap/${roadmap._id}`}
          className="flex items-center justify-between rounded-xl border border-zinc-800 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-violet-500/30 hover:text-violet-300"
        >

          {isCompleted
            ? "Review roadmap"
            : "Open roadmap"}

          <ArrowUpRight size={16} />

        </Link>

      </div>

    </motion.article>
  );
}