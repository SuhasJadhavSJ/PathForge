import { useState, useEffect } from "react";
import {
  useLocation,
  useNavigate,
  Link,
} from "react-router-dom";

import toast from "react-hot-toast";
import { Waypoints, ArrowRight } from "lucide-react";

import { saveRoadmap } from "../api/roadmapApi";
import { useAuthStore } from "../context/AuthStore";
import RoadmapWorkspace from "../components/roadmap/RoadmapWorkspace";

const DRAFT_KEY = "pathforge-generated-draft";

function readDraft() {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);

    if (!stored) {
      return null;
    }

    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export default function GeneratedRoadmap() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = useAuthStore((state) => state.token);

  const [draft] = useState(() => {
    if (location.state?.roadmap) {
      return location.state;
    }

    return readDraft();
  });

  const [saving, setSaving] = useState(false);

  const roadmap = draft?.roadmap;
  const formInput = draft?.formInput;

  useEffect(() => {
    if (draft?.roadmap) {
      try {
        sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(draft)
        );
      } catch (error) {
        console.error("Unable to preserve roadmap:", error);
      }
    }
  }, [draft]);

  async function handleSave() {
    if (saving) {
      return;
    }

    if (!token) {
      try {
        sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(draft)
        );
      } catch {
        toast.error("Unable to preserve your roadmap.");
        return;
      }

      toast.error("Sign in to save your roadmap.");

      navigate("/login", {
        state: {
          from: "/generated",
        },
      });

      return;
    }

    if (!roadmap || !formInput) {
      toast.error("Roadmap information is missing.");
      return;
    }

    try {
      setSaving(true);

      await saveRoadmap(roadmap, formInput);

      sessionStorage.removeItem(DRAFT_KEY);

      toast.success("Roadmap saved successfully!");

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to save roadmap."
      );
    } finally {
      setSaving(false);
    }
  }

  if (!roadmap) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#09090b] px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-violet-500/20 bg-violet-500/10">
            <Waypoints
              size={36}
              className="text-violet-400"
            />
          </div>

          <h1 className="mt-6 text-3xl font-semibold">
            No roadmap generated yet.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Create your personalized learning path to
            start exploring your curriculum.
          </p>

          <Link
            to="/create"
            className="mt-7 inline-flex items-center gap-2
              rounded-xl bg-violet-400 px-6 py-3
              font-semibold text-black hover:bg-violet-300"
          >
            Create roadmap
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <RoadmapWorkspace
      roadmap={roadmap}
      formInput={formInput}
      onSave={handleSave}
      saving={saving}
    />
  );
}