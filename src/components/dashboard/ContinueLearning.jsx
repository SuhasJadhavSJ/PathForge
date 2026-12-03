import { Link } from "react-router-dom";

import {
  ArrowRight,
  Play,
  BookOpen,
  Sparkles,
} from "lucide-react";

import {
  findNextTopic,
} from "../../utils/dashboardAnalytics";

export default function ContinueLearning({
  roadmaps = [],
}) {
  const availableRoadmaps = roadmaps
    .filter(
      (roadmap) =>
        roadmap.status !== "completed" &&
        roadmap.progress.totalTopics > 0
    )
    .sort(
      (a, b) =>
        new Date(
          b.lastAccessedAt || b.createdAt
        ) -
        new Date(
          a.lastAccessedAt || a.createdAt
        )
    );

  const roadmap = availableRoadmaps[0];

  if (!roadmap) {
    return null;
  }

  const nextTopic = findNextTopic(roadmap);

  if (!nextTopic) {
    return null;
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-[#15111f] p-6 lg:p-8">

      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[90px]" />

      <div className="relative">

        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-400">
          <Sparkles size={15} />
          Continue learning
        </div>

        <h2 className="mt-4 text-2xl font-semibold">
          {roadmap.roadmapJSON?.title}
        </h2>

        <div className="mt-5 flex items-start gap-3">

          <BookOpen
            size={18}
            className="mt-1 shrink-0 text-violet-400"
          />

          <div>
            <p className="text-xs text-zinc-500">
              NEXT TOPIC
            </p>

            <p className="mt-1 font-medium text-zinc-200">
              {nextTopic.topicName}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {nextTopic.moduleName}
            </p>
          </div>

        </div>

        <div className="mt-6 max-w-lg">

          <div className="mb-2 flex justify-between text-xs text-zinc-400">
            <span>
              {roadmap.progress.completedCount}/
              {roadmap.progress.totalTopics} topics
            </span>

            <span>
              {roadmap.progress.percentage}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-zinc-800">

            <div
              className="h-full rounded-full bg-violet-400 transition-all duration-500"
              style={{
                width: `${roadmap.progress.percentage}%`,
              }}
            />

          </div>

        </div>

        <Link
          to={`/roadmap/${roadmap._id}?module=${nextTopic.moduleIndex}&topic=${nextTopic.topicIndex}`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-400 px-5 py-3 text-sm font-semibold text-black hover:bg-violet-300"
        >
          <Play size={16} />

          Resume learning

          <ArrowRight size={16} />
        </Link>

      </div>

    </section>
  );
}