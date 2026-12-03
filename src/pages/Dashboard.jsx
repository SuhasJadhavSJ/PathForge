import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  Layers3,
  BookOpen,
  CheckCircle2,
  Target,
  Plus,
  RefreshCw,
  AlertCircle,
  Waypoints,
  ArrowRight,
  Search,
} from "lucide-react";

import {
  getUserRoadmaps,
  deleteRoadmap,
} from "../api/roadmapApi";

import {
  calculateDashboardAnalytics,
} from "../utils/dashboardAnalytics";

import StatCard from "../components/dashboard/StatCard";

import SavedRoadmapCard from "../components/dashboard/SavedRoadmapCard";

import AnalyticsOverview from "../components/dashboard/AnalyticsOverview";

import LearningActivity from "../components/dashboard/LearningActivity";

import ContinueLearning from "../components/dashboard/ContinueLearning";

import DeleteRoadmapModal from "../components/dashboard/DeleteRoadmapModal";

export default function Dashboard({
  showAll = false,
}) {
  const [roadmaps, setRoadmaps] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  const [selectedRoadmap, setSelectedRoadmap] =
    useState(null);

  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadRoadmaps() {
      try {
        setLoading(true);
        setError("");

        const data = await getUserRoadmaps();

        if (active) {
          setRoadmaps(
            Array.isArray(data.roadmaps)
              ? data.roadmaps
              : []
          );
        }

      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
              "Unable to load your roadmaps."
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadRoadmaps();

    return () => {
      active = false;
    };
  }, [reload]);

  const analytics = useMemo(() => {
    return calculateDashboardAnalytics(roadmaps);
  }, [roadmaps]);

  const filteredRoadmaps = useMemo(() => {
    const query = search.trim().toLowerCase();

    return analytics.roadmapDetails.filter(
      (roadmap) => {
        const title =
          roadmap.roadmapJSON?.title || "";

        const subject = roadmap.subject || "";

        const matchesSearch =
          title.toLowerCase().includes(query) ||
          subject.toLowerCase().includes(query);

        const matchesFilter =
          filter === "all" ||
          roadmap.status === filter;

        return matchesSearch && matchesFilter;
      }
    );
  }, [analytics, search, filter]);

  const visibleRoadmaps = showAll
    ? filteredRoadmaps
    : analytics.roadmapDetails.slice(0, 6);

  async function handleDelete() {
    if (!selectedRoadmap || deleting) {
      return;
    }

    try {
      setDeleting(true);

      await deleteRoadmap(selectedRoadmap._id);

      setRoadmaps((previous) =>
        previous.filter(
          (roadmap) =>
            roadmap._id !== selectedRoadmap._id
        )
      );

      setSelectedRoadmap(null);

      toast.success("Roadmap deleted successfully.");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete roadmap."
      );

    } finally {
      setDeleting(false);
    }
  }

  const stats = [
    {
      label: "Saved roadmaps",
      value: analytics.totalRoadmaps,
      icon: Layers3,
      description: "Your learning paths",
      color: "#a78bfa",
    },
    {
      label: "Completed topics",
      value: analytics.completedTopics,
      icon: CheckCircle2,
      description: `Of ${analytics.totalTopics} topics`,
      color: "#34d399",
    },
    {
      label: "Completed modules",
      value: analytics.completedModules,
      icon: BookOpen,
      description: `Of ${analytics.totalModules} modules`,
      color: "#38bdf8",
    },
    {
      label: "Overall progress",
      value: `${analytics.overallProgress}%`,
      icon: Target,
      description: "Across all learning paths",
      color: "#f59e0b",
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-8 text-zinc-100 lg:px-8">

      <div className="mx-auto max-w-[1500px]">

        {/* Page header */}

        <div className="flex flex-wrap items-center justify-between gap-5">

          <div>

            <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
              Your learning workspace
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              {showAll
                ? "My roadmaps"
                : "Dashboard"}
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              {showAll
                ? "Manage and explore your saved learning paths."
                : "Track your progress and continue building your future."}
            </p>

          </div>

          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-400 px-5 py-3 text-sm font-semibold text-black hover:bg-violet-300"
          >
            <Plus size={18} />
            New roadmap
          </Link>

        </div>

        {/* Loading state */}

        {loading ? (
          <div className="mt-8 space-y-6">

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-32 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900"
                />
              ))}

            </div>

            <div className="h-64 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900" />

            <div className="h-80 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900" />

          </div>

        ) : error ? (

          <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">

            <AlertCircle
              size={35}
              className="mx-auto text-red-400"
            />

            <p className="mt-4 text-sm text-zinc-300">
              {error}
            </p>

            <button
              onClick={() =>
                setReload((previous) => previous + 1)
              }
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2 text-sm"
            >
              <RefreshCw size={15} />
              Try again
            </button>

          </div>

        ) : (

          <>

            {/* Dashboard overview */}

            {!showAll && (
              <div className="mt-8 space-y-7">

                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

                  {stats.map((stat) => (
                    <StatCard
                      key={stat.label}
                      {...stat}
                    />
                  ))}

                </div>

                <ContinueLearning
                  roadmaps={analytics.roadmapDetails}
                />

                <AnalyticsOverview
                  analytics={analytics}
                />

              </div>
            )}

            {/* Saved roadmaps */}

            <section className="mt-10">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                  <h2 className="text-xl font-semibold">
                    {showAll
                      ? "All learning paths"
                      : "Your roadmaps"}
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">
                    {analytics.totalRoadmaps} saved roadmaps
                  </p>

                </div>

                {!showAll &&
                  analytics.totalRoadmaps > 6 && (

                  <Link
                    to="/my-roadmaps"
                    className="flex items-center gap-2 text-sm text-violet-400"
                  >
                    View all
                    <ArrowRight size={16} />
                  </Link>

                )}

              </div>

              {/* Search and filters */}

              {showAll && roadmaps.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">

                  <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-zinc-800 bg-[#111113] px-4">

                    <Search
                      size={17}
                      className="text-zinc-500"
                    />

                    <input
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                      placeholder="Search your roadmaps..."
                      className="w-full bg-transparent py-3 text-sm outline-none"
                    />

                  </div>

                  <select
                    value={filter}
                    onChange={(event) =>
                      setFilter(event.target.value)
                    }
                    className="rounded-xl border border-zinc-800 bg-[#111113] px-4 py-3 text-sm"
                  >
                    <option value="all">
                      All roadmaps
                    </option>

                    <option value="ongoing">
                      In progress
                    </option>

                    <option value="completed">
                      Completed
                    </option>

                    <option value="not-started">
                      Not started
                    </option>
                  </select>

                </div>
              )}

              {roadmaps.length === 0 ? (

                <div className="mt-6 rounded-2xl border border-dashed border-zinc-700 bg-[#111113] p-12 text-center">

                  <Waypoints
                    size={40}
                    className="mx-auto text-violet-400"
                  />

                  <h3 className="mt-5 text-xl font-semibold">
                    Start your learning journey
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm text-zinc-500">
                    Generate your first personalized
                    roadmap and track your progress.
                  </p>

                  <Link
                    to="/create"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-400 px-5 py-3 text-sm font-semibold text-black"
                  >
                    <Plus size={17} />
                    Create roadmap
                  </Link>

                </div>

              ) : visibleRoadmaps.length === 0 ? (

                <div className="mt-6 rounded-2xl border border-zinc-800 p-10 text-center text-sm text-zinc-500">
                  No roadmaps match your filters.
                </div>

              ) : (

                <div className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">

                  {visibleRoadmaps.map(
                    (roadmap, index) => (
                      <SavedRoadmapCard
                        key={roadmap._id}
                        roadmap={roadmap}
                        index={index}
                        onDelete={setSelectedRoadmap}
                      />
                    )
                  )}

                </div>

              )}

            </section>

            {!showAll && (
              <div className="mt-8">
                <LearningActivity
                  activity={analytics.activity}
                />
              </div>
            )}

          </>
        )}

      </div>

      <DeleteRoadmapModal
        roadmap={selectedRoadmap}
        deleting={deleting}
        onClose={() => setSelectedRoadmap(null)}
        onConfirm={handleDelete}
      />

    </main>
  );
}