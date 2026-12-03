import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import dayjs from "dayjs";

import {
  UserRound,
  Mail,
  CalendarDays,
  ShieldCheck,
  Layers3,
  Target,
  CheckCircle2,
  BookOpen,
  LogOut,
  ArrowUpRight,
  AlertCircle,
  RefreshCw,
  LockKeyhole,
} from "lucide-react";

import { getMyProfile } from "../api/authApi";
import { getUserRoadmaps } from "../api/roadmapApi";
import { useAuthStore } from "../context/AuthStore";

import {
  calculateDashboardAnalytics,
} from "../utils/dashboardAnalytics";

import StatCard from "../components/dashboard/StatCard";

export default function Profile() {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  const [user, setUser] = useState(null);
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        setLoading(true);
        setError("");

        const [profileData, roadmapData] =
          await Promise.all([
            getMyProfile(),
            getUserRoadmaps(),
          ]);

        if (active) {
          setUser(profileData.user || profileData);
          setRoadmaps(roadmapData.roadmaps || []);
        }

      } catch (error) {
        if (!active) {
          return;
        }

        if (error.response?.status === 401) {
          logout();

          toast.error("Please sign in again.");

          navigate("/login", {
            replace: true,
          });

          return;
        }

        setError(
          error.response?.data?.message ||
            "Unable to load your profile."
        );

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [navigate, logout, reload]);

  function handleLogout() {
    logout();

    toast.success("Signed out successfully.");

    navigate("/", {
      replace: true,
    });
  }

  if (loading) {
    return (
      <main className="min-h-screen space-y-6 bg-[#09090b] p-8">

        <div className="h-64 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900" />

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900"
            />
          ))}

        </div>

      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="p-8 text-zinc-100">

        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-10 text-center">

          <AlertCircle
            size={35}
            className="mx-auto text-red-400"
          />

          <p className="mt-4 text-sm text-zinc-400">
            {error || "Profile unavailable."}
          </p>

          <button
            onClick={() => setReload((old) => old + 1)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-3 text-sm"
          >
            <RefreshCw size={16} />
            Try again
          </button>

        </div>

      </main>
    );
  }

  const analytics = calculateDashboardAnalytics(roadmaps);

  const initials = (user.name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  let memberSince = "Not available";

  if (user.createdAt && dayjs(user.createdAt).isValid()) {
    memberSince = dayjs(user.createdAt).format("MMMM YYYY");
  }

  const stats = [
    {
      label: "Saved roadmaps",
      value: analytics.totalRoadmaps,
      icon: Layers3,
      color: "#a78bfa",
      description: "Personal learning paths",
    },
    {
      label: "Completed topics",
      value: analytics.completedTopics,
      icon: CheckCircle2,
      color: "#34d399",
      description: `Of ${analytics.totalTopics} topics`,
    },
    {
      label: "Completed modules",
      value: analytics.completedModules,
      icon: BookOpen,
      color: "#38bdf8",
      description: `Of ${analytics.totalModules} modules`,
    },
    {
      label: "Learning progress",
      value: `${analytics.overallProgress}%`,
      icon: Target,
      color: "#f59e0b",
      description: "Overall topic completion",
    },
  ];

  return (
    <main className="min-h-screen bg-[#09090b] px-5 py-8 text-zinc-100 lg:px-8">

      <div className="mx-auto max-w-6xl">

        <p className="text-xs uppercase tracking-widest text-violet-400">
          Account workspace
        </p>

        <h1 className="mt-3 text-4xl font-semibold">
          My profile
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Manage your account and review your learning journey.
        </p>

        {/* Profile header */}

        <section className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113]">

          <div className="grid-background relative h-36 overflow-hidden bg-gradient-to-r from-violet-950 to-[#111113]">

            <div className="absolute right-10 top-0 h-40 w-64 rounded-full bg-violet-500/20 blur-[70px]" />

          </div>

          <div className="relative px-6 pb-7 lg:px-8">

            <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#111113] bg-violet-400 text-3xl font-bold text-black">
              {initials}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-5">

              <div>

                <h2 className="text-2xl font-semibold">
                  {user.name}
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                  {user.email}
                </p>

                <div className="mt-3 inline-flex items-center gap-2 text-xs text-emerald-400">
                  <ShieldCheck size={15} />
                  Registered account
                </div>

              </div>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-3 text-sm hover:border-violet-400"
              >
                View dashboard
                <ArrowUpRight size={16} />
              </Link>

            </div>

          </div>

        </section>

        {/* Learning statistics */}

        <div className="mt-7 grid grid-cols-2 gap-4 xl:grid-cols-4">

          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}

        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          {/* Personal information */}

          <section className="rounded-2xl border border-zinc-800 bg-[#111113] p-6">

            <div className="flex items-center gap-2">

              <UserRound
                size={20}
                className="text-violet-400"
              />

              <h2 className="text-lg font-semibold">
                Personal information
              </h2>

            </div>

            <div className="mt-6 divide-y divide-zinc-800">

              <div className="flex items-center gap-4 py-4">

                <UserRound
                  size={18}
                  className="text-zinc-500"
                />

                <div>
                  <p className="text-xs text-zinc-500">
                    Full name
                  </p>

                  <p className="mt-1 text-sm">
                    {user.name}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4 py-4">

                <Mail
                  size={18}
                  className="text-zinc-500"
                />

                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">
                    Email address
                  </p>

                  <p className="mt-1 break-all text-sm">
                    {user.email}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4 py-4">

                <CalendarDays
                  size={18}
                  className="text-zinc-500"
                />

                <div>
                  <p className="text-xs text-zinc-500">
                    Member since
                  </p>

                  <p className="mt-1 text-sm">
                    {memberSince}
                  </p>
                </div>

              </div>

            </div>

          </section>

          {/* Account security */}

          <section className="rounded-2xl border border-zinc-800 bg-[#111113] p-6">

            <div className="flex items-center gap-2">

              <ShieldCheck
                size={20}
                className="text-violet-400"
              />

              <h2 className="text-lg font-semibold">
                Account & security
              </h2>

            </div>

            <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">

              <div className="flex items-center gap-3">

                <LockKeyhole
                  size={19}
                  className="text-emerald-400"
                />

                <div>
                  <p className="text-sm font-medium">
                    Private learning workspace
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    Your personal roadmaps and learning
                    progress are restricted to your account.
                  </p>
                </div>

              </div>

            </div>

            <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">

              <div className="flex items-center gap-3">

                <ShieldCheck
                  size={19}
                  className="text-violet-400"
                />

                <div>
                  <p className="text-sm font-medium">
                    Authenticated session
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                    Protected API requests require a valid
                    authentication token.
                  </p>
                </div>

              </div>

            </div>

            <button
              onClick={handleLogout}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-5 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut size={17} />
              Sign out
            </button>

          </section>

        </div>

      </div>

    </main>
  );
}