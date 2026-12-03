import { Link } from "react-router-dom";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

import {
  Activity,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

dayjs.extend(relativeTime);

export default function LearningActivity({
  activity = [],
}) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-[#111113] p-6">

      <div className="flex items-center gap-2">

        <Activity
          size={19}
          className="text-violet-400"
        />

        <h2 className="font-semibold">
          Recent learning activity
        </h2>

      </div>

      <p className="mt-2 text-xs text-zinc-500">
        Your latest completed topics
      </p>

      {activity.length === 0 ? (
        <div className="py-12 text-center">

          <Activity
            size={30}
            className="mx-auto text-zinc-700"
          />

          <p className="mt-4 text-sm text-zinc-400">
            No learning activity yet.
          </p>

          <p className="mt-2 text-xs text-zinc-600">
            Complete your first topic to get started.
          </p>

        </div>
      ) : (
        <div className="mt-6 divide-y divide-zinc-800">

          {activity.slice(0, 5).map((item, index) => (
            <Link
              key={`${item.roadmapId}-${index}`}
              to={`/roadmap/${item.roadmapId}`}
              className="group flex items-start gap-3 py-4"
            >

              <div className="rounded-lg bg-emerald-500/10 p-2">

                <CheckCircle2
                  size={17}
                  className="text-emerald-400"
                />

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-sm font-medium text-zinc-200">
                  {item.topic}
                </p>

                <p className="mt-1 truncate text-xs text-zinc-500">
                  {item.roadmapTitle}
                </p>

                <p className="mt-2 text-xs text-zinc-600">
                  {dayjs(item.completedAt).fromNow()}
                </p>

              </div>

              <ArrowUpRight
                size={16}
                className="text-zinc-600 group-hover:text-violet-400"
              />

            </Link>
          ))}

        </div>
      )}

    </section>
  );
}