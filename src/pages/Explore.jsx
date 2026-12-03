import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Search,
  Compass,
  ArrowUpRight,
  Layers3,
  Clock,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Waypoints,
  Globe,
  Sparkles,
} from "lucide-react";

import { exploreRoadmaps } from "../api/roadmapApi";

const domains = [
  "All domains",
  "Cybersecurity",
  "Web Development",
  "MERN",
  "AI / Machine Learning",
  "Data Science",
  "Cloud Computing",
  "Python Programming",
];

const durations = [
  "All durations",
  "1 Month",
  "3 Months",
  "6 Months",
  "12 Months",
];

export default function Explore() {
  const [roadmaps, setRoadmaps] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("");
  const [duration, setDuration] = useState("");
  const [sort, setSort] = useState("popular");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    async function loadRoadmaps() {
      try {
        setLoading(true);
        setError("");

        const data = await exploreRoadmaps({
          q: query,
          domain,
          duration,
          sort,
          page,
          perPage: 9,
        });

        if (active) {
          setRoadmaps(data.roadmaps || []);
          setTotalPages(data.totalPages || 1);
          setTotal(data.total || 0);
        }
      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
              "Unable to load roadmaps."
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
  }, [query, domain, duration, sort, page, reload]);

  function resetFilters() {
    setSearch("");
    setQuery("");
    setDomain("");
    setDuration("");
    setSort("popular");
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">

      {/* Hero section */}

      <section className="relative overflow-hidden border-b border-zinc-800">

        <div className="grid-background absolute inset-0 opacity-30" />

        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-96 -translate-x-1/2 rounded-full bg-violet-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center lg:py-28">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
              <Compass size={15} />
              Discover your next learning path
            </div>

            <h1 className="mt-7 text-5xl font-semibold tracking-tight md:text-7xl">
              Explore.
              <span className="text-violet-400">
                {" "}Learn.
              </span>
              <br />
              Build your future.
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
              Discover structured learning paths across
              technology, cybersecurity, development
              and emerging fields.
            </p>

            <div className="mx-auto mt-9 flex max-w-2xl items-center gap-3 rounded-2xl border border-zinc-700 bg-[#141416] px-5">

              <Search
                size={21}
                className="shrink-0 text-violet-400"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search roadmaps, skills or technologies..."
                aria-label="Search roadmaps"
                maxLength={120}
                className="w-full bg-transparent py-5 text-sm outline-none"
              />

            </div>

          </motion.div>

        </div>
      </section>

      {/* Roadmap collection */}

      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-semibold">
              Public roadmaps
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              {total} learning paths available
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-400 px-5 py-3 text-sm font-semibold text-black hover:bg-violet-300"
          >
            <Sparkles size={17} />
            Create your own
          </Link>

        </div>

        {/* Filters */}

        <div className="mt-8 flex flex-wrap gap-3">

          <select
            value={domain}
            aria-label="Filter by domain"
            onChange={(event) => {
              setDomain(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-800 bg-[#111113] px-4 py-3 text-sm"
          >
            {domains.map((item, index) => (
              <option
                key={item}
                value={index === 0 ? "" : item}
              >
                {item}
              </option>
            ))}
          </select>

          <select
            value={duration}
            aria-label="Filter by duration"
            onChange={(event) => {
              setDuration(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-800 bg-[#111113] px-4 py-3 text-sm"
          >
            {durations.map((item, index) => (
              <option
                key={item}
                value={index === 0 ? "" : item}
              >
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            aria-label="Sort roadmaps"
            onChange={(event) => {
              setSort(event.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-zinc-800 bg-[#111113] px-4 py-3 text-sm"
          >
            <option value="popular">Popular</option>
            <option value="newest">Newest</option>
          </select>

          <button
            onClick={resetFilters}
            className="rounded-xl px-4 py-3 text-sm text-zinc-400 hover:text-white"
          >
            Reset filters
          </button>

        </div>

        {/* Loading */}

        {loading ? (

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900"
              />
            ))}

          </div>

        ) : error ? (

          <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center">

            <AlertCircle
              size={35}
              className="mx-auto text-red-400"
            />

            <p className="mt-4 text-sm text-zinc-400">
              {error}
            </p>

            <button
              onClick={() => setReload((old) => old + 1)}
              className="mt-5 rounded-xl border border-zinc-700 px-5 py-2 text-sm"
            >
              Try again
            </button>

          </div>

        ) : roadmaps.length === 0 ? (

          <div className="mt-8 rounded-2xl border border-dashed border-zinc-700 bg-[#111113] p-16 text-center">

            <Waypoints
              size={45}
              className="mx-auto text-violet-400"
            />

            <h3 className="mt-5 text-xl font-semibold">
              No roadmaps found
            </h3>

            <p className="mt-3 text-sm text-zinc-500">
              Try different filters or generate
              your own personalized roadmap.
            </p>

            <Link
              to="/create"
              className="mt-6 inline-flex rounded-xl bg-violet-400 px-5 py-3 text-sm font-semibold text-black"
            >
              Generate roadmap
            </Link>

          </div>

        ) : (

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {roadmaps.map((roadmap, index) => {
              const data = roadmap.roadmapJSON || {};
              const modules = data.modules || [];

              let totalTopics = 0;

              for (let i = 0; i < modules.length; i++) {
                totalTopics += modules[i].topics?.length || 0;
              }

              return (
                <motion.article
                  key={roadmap._id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.05, 0.3),
                  }}
                  className="group flex flex-col rounded-2xl border border-zinc-800 bg-[#111113] p-6 transition hover:border-violet-500/40"
                >

                  <div className="flex items-center justify-between">

                    <div className="rounded-xl bg-violet-500/10 p-3">
                      <Layers3
                        size={24}
                        className="text-violet-400"
                      />
                    </div>

                    <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <Globe size={13} />
                      Public
                    </span>

                  </div>

                  <p className="mt-6 text-xs font-medium text-violet-400">
                    {roadmap.subject}
                  </p>

                  <h3 className="mt-2 line-clamp-2 text-xl font-semibold">
                    {data.title || roadmap.subject}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-4 text-xs text-zinc-400">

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
                      {totalTopics} topics
                    </span>

                  </div>

                  <div className="mt-auto pt-7">

                    <Link
                      to={`/roadmap/${roadmap._id}`}
                      className="flex items-center justify-between rounded-xl border border-zinc-800 px-4 py-3 text-sm transition group-hover:border-violet-500/30 group-hover:text-violet-300"
                    >
                      Explore roadmap
                      <ArrowUpRight size={17} />
                    </Link>

                  </div>

                </motion.article>
              );
            })}

          </div>

        )}

        {/* Pagination */}

        {!loading && !error && totalPages > 1 && (

          <div className="mt-10 flex items-center justify-center gap-5">

            <button
              disabled={page <= 1}
              onClick={() => setPage((old) => old - 1)}
              aria-label="Previous page"
              className="rounded-xl border border-zinc-800 p-3 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm text-zinc-400">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((old) => old + 1)}
              aria-label="Next page"
              className="rounded-xl border border-zinc-800 p-3 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>

          </div>

        )}

      </section>

    </main>
  );
}