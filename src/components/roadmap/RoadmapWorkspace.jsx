import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useSearchParams, } from "react-router-dom";
import toast from "react-hot-toast";

import {
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
  Layers3,
  Download,
  Bookmark,
  Network,
  List,
  Sparkles,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import RoadmapGraph from "./RoadmapGraph";
import ModuleDetails from "./ModuleDetails";
import { exportCurriculumPDF } from "../../utils/exportPdf";
import { useAuthStore } from "../../context/AuthStore";
import ProgressOverview from "./ProgressOverview";

import { calculateProgress } from "../../utils/roadmapProgress";

import { updateRoadmapProgress } from "../../api/roadmapApi";

export default function RoadmapWorkspace({
  roadmap,
  formInput,
  onSave,
  saving = false,
  saved = false,
  roadmapId = null,
  isOwner = false,
  initialCompletedTopics = [],
}) {
    const token = useAuthStore((state) => state.token);
const navigate = useNavigate();

const [searchParams] = useSearchParams();

const requestedModule = Number(
  searchParams.get("module") || 0
);

const requestedTopic = Number(
  searchParams.get("topic") ?? -1
);

const [selectedModule, setSelectedModule] =
  useState(() => {
    const totalModules =
      roadmap?.modules?.length || 0;

    if (
      Number.isInteger(requestedModule) &&
      requestedModule >= 0 &&
      requestedModule < totalModules
    ) {
      return requestedModule;
    }

    return 0;
  });

const [view, setView] = useState("graph");
const [exporting, setExporting] = useState(false);
  const [completedTopics, setCompletedTopics] =
  useState(initialCompletedTopics);

const [updatingTopic, setUpdatingTopic] =
  useState(null);

  const modules = Array.isArray(roadmap?.modules)
    ? roadmap.modules
    : [];

    const canTrackProgress = Boolean(
  isOwner && roadmapId
);

const progress = calculateProgress(
  modules,
  completedTopics
);

  let totalTopics = 0;
  let totalResources = 0;

  for (let i = 0; i < modules.length; i++) {
    totalTopics += modules[i].topics?.length || 0;
    totalResources += modules[i].resources?.length || 0;
  }


  async function handleToggleTopic(
  moduleIndex,
  topicIndex,
  completed
) {
  if (!canTrackProgress || updatingTopic !== null) {
    return;
  }

  try {
    setUpdatingTopic(
      `${moduleIndex}-${topicIndex}`
    );

    const data = await updateRoadmapProgress(
      roadmapId,
      moduleIndex,
      topicIndex,
      completed
    );

    setCompletedTopics(data.completedTopics);

    if (completed) {
      toast.success("Topic completed!");
    } else {
      toast.success("Topic marked as incomplete.");
    }

  } catch (error) {
    console.error("Progress update error:", error);

    toast.error(
      error.response?.data?.message ||
        "Unable to update progress."
    );

  } finally {
    setUpdatingTopic(null);
  }
}

  async function handleExport() {
    if (exporting) {
      return;
    }

    try {
      setExporting(true);

      await exportCurriculumPDF(roadmap);

      toast.success("PDF exported successfully.");
    } catch (error) {
      console.error(error);
      toast.error("Unable to export roadmap.");
    } finally {
      setExporting(false);
    }
  }

  const stats = [
    {
      label: "Duration",
      value: roadmap.duration || "Not specified",
      icon: Clock,
    },
    {
      label: "Modules",
      value: modules.length,
      icon: Layers3,
    },
    {
      label: "Learning topics",
      value: totalTopics,
      icon: BookOpen,
    },
    {
      label: "Resources",
      value: totalResources,
      icon: Network,
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="relative overflow-hidden border-b border-zinc-800">
        <div className="pointer-events-none absolute inset-0 grid-background opacity-40" />

        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-[1500px] px-5 py-10 lg:px-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm
              text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
                <Sparkles size={15} />
                Personalized learning path
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-3xl font-semibold
                  leading-tight tracking-tight md:text-5xl"
              >
                {roadmap.title}
              </motion.h1>

              <div className="mt-5 flex flex-wrap gap-2">
                {formInput?.subject && (
                  <span className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300">
                    {formInput.subject}
                  </span>
                )}

                {formInput?.level && (
                  <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
                    {formInput.level}
                  </span>
                )}

                <span className="rounded-full border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400">
                  AI-generated curriculum
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleExport}
                disabled={exporting}
                className="flex items-center gap-2 rounded-xl
                  border border-zinc-700 bg-zinc-900 px-4 py-3
                  text-sm font-medium hover:bg-zinc-800
                  disabled:opacity-50"
              >
                {exporting ? (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <Download size={17} />
                )}

                Export PDF
              </button>

              {onSave && !saved && (
                <button
                  onClick={onSave}
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl
                    bg-violet-400 px-5 py-3 text-sm font-semibold
                    text-black hover:bg-violet-300
                    disabled:opacity-50"
                >
                  {saving ? (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <Bookmark size={17} />
                  )}

                  {saving
  ? "Saving..."
  : token
    ? "Save roadmap"
    : "Sign in to save"}
                </button>
              )}

              {saved && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                  <CheckCircle2 size={17} />
                  Saved roadmap
                </div>
              )}
            </div>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="rounded-2xl border border-zinc-800
                    bg-[#111113]/90 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-zinc-500">
                      {stat.label}
                    </p>

                    <Icon
                      size={17}
                      className="text-violet-400"
                    />
                  </div>

                  <p className="mt-3 text-2xl font-semibold">
                    {stat.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 py-8 lg:px-10">
        {canTrackProgress && (
  <ProgressOverview
    progress={progress}
    totalModules={modules.length}
  />
)}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">
              Your learning journey
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Select a module to explore its curriculum.
            </p>
          </div>

          <div className="flex gap-1 rounded-xl border border-zinc-800 bg-[#111113] p-1">
            <button
              onClick={() => setView("graph")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm
                ${
                  view === "graph"
                    ? "bg-zinc-800 text-violet-300"
                    : "text-zinc-500"
                }`}
            >
              <Network size={16} />
              Graph
            </button>

            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm
                ${
                  view === "list"
                    ? "bg-zinc-800 text-violet-300"
                    : "text-zinc-500"
                }`}
            >
              <List size={16} />
              List
            </button>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="min-w-0">
            {view === "graph" ? (
              <RoadmapGraph
  modules={modules}
  selectedModule={selectedModule}
  onSelectModule={setSelectedModule}
  moduleProgress={progress.moduleProgress}
  canTrackProgress={canTrackProgress}
/>
            ) : (
              <div className="space-y-3">
                {modules.map((module, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ x: 3 }}
                    onClick={() => setSelectedModule(index)}
                    className={`flex w-full items-center gap-4
                      rounded-2xl border p-5 text-left transition
                      ${
                        selectedModule === index
                          ? "border-violet-400/60 bg-violet-500/10"
                          : "border-zinc-800 bg-[#111113] hover:border-zinc-600"
                      }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-semibold text-violet-400">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {module.name}
                      </h3>

                      <p className="mt-2 text-xs text-zinc-500">
                        {module.duration} ·{" "}
                        {module.topics?.length || 0} topics
                      </p>
                    </div>

                    <ArrowRight
                      size={18}
                      className="text-zinc-500"
                    />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24">
<ModuleDetails
  module={modules[selectedModule]}
  index={selectedModule}
  completedTopics={completedTopics}
  onToggleTopic={handleToggleTopic}
  canTrackProgress={canTrackProgress}
  updatingTopic={updatingTopic}
  highlightedTopic={
    selectedModule === requestedModule
      ? requestedTopic
      : -1
  }
/>
          </div>
        </div>
      </div>
    </main>
  );
}