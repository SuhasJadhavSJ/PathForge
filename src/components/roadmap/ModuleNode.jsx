import { Handle, Position } from "@xyflow/react";

import {
  BookOpen,
  Clock,
  ChevronRight,
  Layers3,
  CheckCircle2,
} from "lucide-react";

export default function ModuleNode({
  data,
  selected,
}) {
  const isCompleted =
    data.canTrackProgress &&
    data.progress === 100;

  let borderStyle =
    "border-zinc-700 bg-[#141416]";

  if (selected) {
    borderStyle =
      "border-violet-400 bg-[#211a32]";
  }

  if (isCompleted) {
    borderStyle =
      "border-emerald-500/50 bg-[#10231b]";
  }

  return (
    <div
      className={`w-[290px] rounded-2xl border p-5
        transition-all duration-300 ${borderStyle}`}
    >

      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: isCompleted
            ? "#34d399"
            : "#a78bfa",
          width: 10,
          height: 10,
        }}
      />

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <div className="rounded-lg bg-violet-500/10 p-2">

            {isCompleted ? (
              <CheckCircle2
                size={17}
                className="text-emerald-400"
              />
            ) : (
              <Layers3
                size={17}
                className="text-violet-400"
              />
            )}

          </div>

          <span className="text-xs font-medium tracking-widest text-violet-400">
            MODULE{" "}
            {String(data.index + 1).padStart(2, "0")}
          </span>

        </div>

        <ChevronRight
          size={17}
          className="text-zinc-500"
        />

      </div>

      <h3 className="mt-4 text-base font-semibold leading-snug text-zinc-100">
        {data.name}
      </h3>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-400">

        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          {data.duration}
        </span>

        <span className="flex items-center gap-1.5">
          <BookOpen size={13} />
          {data.topicCount} topics
        </span>

      </div>

      {data.canTrackProgress && (
        <div className="mt-5">

          <div className="mb-2 flex justify-between text-xs">

            <span
              className={
                isCompleted
                  ? "text-emerald-400"
                  : "text-zinc-500"
              }
            >
              {isCompleted
                ? "Completed"
                : `${data.completedTopics}/${data.topicCount} topics`}
            </span>

            <span className="text-zinc-300">
              {data.progress}%
            </span>

          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">

            <div
              style={{
                width: `${data.progress}%`,
              }}
              className={`h-full rounded-full
                transition-all duration-500
                ${
                  isCompleted
                    ? "bg-emerald-400"
                    : "bg-violet-400"
                }`}
            />

          </div>

        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          background: isCompleted
            ? "#34d399"
            : "#a78bfa",
          width: 10,
          height: 10,
        }}
      />

    </div>
  );
}