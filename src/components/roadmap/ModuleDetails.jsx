import { motion, AnimatePresence } from "framer-motion";

import {
  Clock,
  BookOpen,
  ExternalLink,
  Circle,
  Layers3,
  GraduationCap,
  CheckCircle2,
LoaderCircle,
LockKeyhole,
} from "lucide-react";

function getSafeUrl(value) {
  try {
    const url = new URL(value);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      return url.href;
    }

    return null;
  } catch {
    return null;
  }
}

export default function ModuleDetails({
  module,
  index,
  completedTopics = [],
  onToggleTopic,
  canTrackProgress = false,
  updatingTopic = null,
  highlightedTopic = -1,
}) {
  if (!module) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-8 text-center">
        <Layers3
          size={36}
          className="mx-auto text-zinc-600"
        />

        <p className="mt-4 text-sm text-zinc-400">
          Select a module to explore its learning objectives.
        </p>
      </div>
    );
  }

  const topics = Array.isArray(module.topics)
    ? module.topics
    : [];

  const resources = Array.isArray(module.resources)
    ? module.resources
    : [];

  return (
    <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="border-b border-zinc-800 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-violet-400">
              <Layers3 size={15} />
              MODULE {String(index + 1).padStart(2, "0")}
            </div>

            <h2 className="mt-4 text-2xl font-semibold leading-tight">
              {module.name}
            </h2>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-400">
              <span className="flex items-center gap-2">
                <Clock size={15} />
                {module.duration}
              </span>

              <span className="flex items-center gap-2">
                <BookOpen size={15} />
                {topics.length} topics
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-2">
              <GraduationCap
                size={19}
                className="text-violet-400"
              />

              <h3 className="font-semibold">
                Learning objectives
              </h3>
            </div>

            <div className="mt-5 space-y-3">

  {topics.map((topic, i) => {
    const isCompleted = completedTopics.some(
      (item) =>
        item.moduleIndex === index &&
        item.topicIndex === i
    );

    const isUpdating =
      updatingTopic === `${index}-${i}`;

    const isHighlighted =
    highlightedTopic === i && !isCompleted;

    return (
      <button
        key={i}
        type="button"
        aria-pressed={isCompleted}
        disabled={
          !canTrackProgress ||
          updatingTopic !== null
        }
        onClick={() =>
          onToggleTopic(index, i, !isCompleted)
        }
        className={`flex w-full items-start gap-3
          rounded-xl border p-4 text-left transition
          ${
            isCompleted
              ? "border-emerald-500/20 bg-emerald-500/5"
              : "border-zinc-800 bg-zinc-900/50"
          }
          ${
            canTrackProgress
              ? "hover:border-violet-500/40"
              : "cursor-default"
          }
          ${
            isHighlighted
      ? "ring-2 ring-violet-400/60"
      : ""
          }`}
      >

        {isUpdating ? (
          <LoaderCircle
            size={18}
            className="mt-0.5 shrink-0 animate-spin text-violet-400"
          />
        ) : isCompleted ? (
          <CheckCircle2
            size={18}
            className="mt-0.5 shrink-0 text-emerald-400"
          />
        ) : (
          <Circle
            size={18}
            className="mt-0.5 shrink-0 text-zinc-500"
          />
        )}

        <span
          className={`text-sm leading-relaxed
            ${
              isCompleted
                ? "text-zinc-500 line-through"
                : "text-zinc-300"
            }`}
        >
          {topic}
        </span>

      </button>
    );
  })}

  {!canTrackProgress && (
    <div className="mt-4 flex items-center gap-2 rounded-xl border border-zinc-800 p-3 text-xs text-zinc-500">
      <LockKeyhole size={15} />

      Progress tracking is available on your
      personal saved roadmaps.
    </div>
  )}

</div>

            <div className="my-7 border-t border-zinc-800" />

            <div className="flex items-center gap-2">
              <BookOpen
                size={19}
                className="text-violet-400"
              />

              <h3 className="font-semibold">
                Recommended resources
              </h3>
            </div>

            <div className="mt-5 space-y-3">
              {resources.map((resource, i) => {
                const safeUrl = getSafeUrl(resource.url);

                return (
                  <div
                    key={i}
                    className="rounded-xl border border-zinc-800
                      bg-zinc-900/50 p-4 transition
                      hover:border-violet-500/40"
                  >
                    <span className="rounded-md bg-violet-500/10 px-2 py-1 text-[10px] uppercase tracking-wider text-violet-300">
                      {resource.type || "Resource"}
                    </span>

                    <p className="mt-3 text-sm font-medium text-zinc-200">
                      {resource.title}
                    </p>

                    {safeUrl ? (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center
                          gap-2 text-xs text-violet-400
                          hover:text-violet-300"
                      >
                        Open resource
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <p className="mt-3 text-xs text-zinc-500">
                        Resource link unavailable
                      </p>
                    )}
                  </div>
                );
              })}

              {resources.length === 0 && (
                <p className="text-sm text-zinc-500">
                  No resources were provided for this module.
                </p>
              )}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-zinc-500">
              Resources are AI-generated recommendations.
              Verify their availability and accuracy before use.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}