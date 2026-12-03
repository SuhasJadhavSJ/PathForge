import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  LoaderCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

import { getRoadmapById } from "../api/roadmapApi";
import { useAuthStore } from "../context/AuthStore";
import RoadmapWorkspace from "./roadmap/RoadmapWorkspace";

export default function ViewRoadmap() {
  const { id } = useParams();

  const token = useAuthStore((state) => state.token);

  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadRoadmap() {
      try {
        setLoading(true);
        setError("");

        const data = await getRoadmapById(id);

        if (!data.roadmap?.roadmapJSON) {
          throw new Error("Invalid roadmap response.");
        }

if (active) {
  setDocument(data.roadmap);
  setIsOwner(Boolean(data.isOwner));
}
      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message ||
              "Unable to load this roadmap."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadRoadmap();

    return () => {
      active = false;
    };
  }, [id, token]);

  if (loading) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#09090b]">
        <div className="text-center">
          <LoaderCircle
            size={36}
            className="mx-auto animate-spin text-violet-400"
          />

          <p className="mt-4 text-sm text-zinc-400">
            Loading your roadmap...
          </p>
        </div>
      </main>
    );
  }

  if (error || !document) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#09090b] px-6">
        <div className="max-w-md text-center">
          <AlertCircle
            size={42}
            className="mx-auto text-red-400"
          />

          <h1 className="mt-5 text-2xl font-semibold">
            Roadmap unavailable
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            {error || "Roadmap not found."}
          </p>

          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2
              rounded-xl border border-zinc-800 px-5 py-3
              text-sm hover:bg-zinc-900"
          >
            <ArrowLeft size={16} />
            Explore roadmaps
          </Link>
        </div>
      </main>
    );
  }

return (
  <RoadmapWorkspace
    key={`${id}-${isOwner}`}
    roadmap={document.roadmapJSON}
    formInput={document.formInput}
    roadmapId={document._id}
    isOwner={isOwner}
    saved={isOwner}
    initialCompletedTopics={
      isOwner
        ? document.completedTopics || []
        : []
    }
  />
);
}