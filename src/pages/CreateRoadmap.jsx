import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useFormStore } from "../context/FormStore";
import { generateRoadmap } from "../api/roadmapApi";
import toast from "react-hot-toast";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Database,
  Globe,
  Terminal,
  Target,
  Clock,
  BookOpen,
  SlidersHorizontal,
  Sparkles,
  Layers3,
  LoaderCircle,
  Plus,
  X,
  GraduationCap,
  Briefcase,
  Rocket,
  Zap,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    label: "Domain",
    title: "What do you want to master?",
    description: "Choose a domain or define your own learning path.",
    field: "subject",
    icon: Layers3,
  },
  {
    label: "Experience",
    title: "Where are you starting from?",
    description: "We will tailor your roadmap to your current experience.",
    field: "level",
    icon: GraduationCap,
  },
  {
    label: "Timeline",
    title: "Set your learning timeline.",
    description: "Choose a duration that fits your schedule.",
    field: "duration",
    icon: Clock,
  },
  {
    label: "Goals",
    title: "What are you working towards?",
    description: "Select the outcomes that matter to you.",
    field: "goals",
    icon: Target,
  },
  {
    label: "Resources",
    title: "How do you prefer to learn?",
    description: "Choose your preferred learning resources.",
    field: "resources",
    icon: BookOpen,
  },
  {
    label: "Constraints",
    title: "Make it work for your lifestyle.",
    description: "Tell us about any limitations. This step is optional.",
    field: "constraints",
    icon: SlidersHorizontal,
  },
  {
    label: "Review",
    title: "Your future starts here.",
    description: "Review your preferences before generating your roadmap.",
    icon: Sparkles,
  },
];

const domains = [
  {
    label: "MERN",
    description: "Build full-stack JavaScript applications",
    icon: Code2,
  },
  {
    label: "AI / Machine Learning",
    description: "Models, algorithms and intelligent systems",
    icon: BrainCircuit,
  },
  {
    label: "Cybersecurity",
    description: "Protect systems, networks and applications",
    icon: ShieldCheck,
  },
  {
    label: "Data Science",
    description: "Transform data into actionable insights",
    icon: Database,
  },
  {
    label: "Web Development",
    description: "Create modern web experiences",
    icon: Globe,
  },
  {
    label: "Python Programming",
    description: "Programming, automation and scripting",
    icon: Terminal,
  },
];

const levels = [
  {
    label: "Beginner",
    description: "Starting from the fundamentals",
    icon: GraduationCap,
  },
  {
    label: "Intermediate",
    description: "Building on existing knowledge",
    icon: Layers3,
  },
  {
    label: "Advanced",
    description: "Developing specialized expertise",
    icon: Rocket,
  },
];

const durations = [
  {
    label: "1 Month",
    description: "Focused and intensive",
    icon: Zap,
  },
  {
    label: "3 Months",
    description: "Balanced learning journey",
    icon: Clock,
  },
  {
    label: "6 Months",
    description: "Comprehensive development",
    icon: BookOpen,
  },
  {
    label: "12 Months",
    description: "Long-term learning",
    icon: Target,
  },
];

const goals = [
  "Learn Fundamentals",
  "Build Real Projects",
  "Crack Internship",
  "Get a Job",
  "Career Switch",
  "Become Expert",
];

const resources = [
  "YouTube Videos",
  "Paid Courses",
  "Documentation",
  "Blogs / Articles",
  "Interactive Websites",
  "GitHub Repositories",
];

const constraints = [
  "Only free resources",
  "Prefer Hindi explanations",
  "Limited to 1 hour per day",
  "Slow internet",
  "No long video courses",
  "Prefer text-based learning",
];

function OptionCard({
  label,
  description,
  icon: Icon,
  selected,
  onClick,
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      aria-pressed={selected}
      className={`relative flex items-start gap-4 rounded-2xl
        border p-5 text-left transition-colors duration-200
        ${
          selected
            ? "border-violet-400/70 bg-violet-500/10"
            : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-600"
        }`}
    >
      {Icon && (
        <div
          className={`rounded-xl p-3 ${
            selected
              ? "bg-violet-500/20 text-violet-300"
              : "bg-zinc-800 text-zinc-400"
          }`}
        >
          <Icon size={21} />
        </div>
      )}

      <div className="flex-1 pr-5">
        <h3 className="font-semibold text-zinc-100">
          {label}
        </h3>

        {description && (
          <p className="mt-1 text-sm leading-relaxed text-zinc-500">
            {description}
          </p>
        )}
      </div>

      <div
        className={`absolute right-4 top-4 flex h-5 w-5
          items-center justify-center rounded-full border
          ${
            selected
              ? "border-violet-400 bg-violet-400 text-black"
              : "border-zinc-700"
          }`}
      >
        {selected && <Check size={13} />}
      </div>
    </motion.button>
  );
}

export default function CreateRoadmap() {
  const navigate = useNavigate();

  const { form, setField, resetForm } = useFormStore();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [customConstraint, setCustomConstraint] = useState("");
  const [loading, setLoading] = useState(false);

  const currentStep = steps[step];
  const progress = Math.round(((step + 1) / steps.length) * 100);

  function toggleOption(field, value) {
    const selected = form[field];

    if (selected.includes(value)) {
      setField(
        field,
        selected.filter((item) => item !== value)
      );
    } else {
      setField(field, [...selected, value]);
    }
  }

  function addConstraint() {
    const value = customConstraint.trim();

    if (!value) {
      return;
    }

    if (form.constraints.includes(value)) {
      toast.error("This constraint already exists.");
      return;
    }

    setField("constraints", [...form.constraints, value]);
    setCustomConstraint("");
  }

  function canContinue() {
    switch (step) {
      case 0:
        return form.subject.trim().length > 0;
      case 1:
        return Boolean(form.level);
      case 2:
        return Boolean(form.duration);
      case 3:
        return form.goals.length > 0;
      case 4:
        return form.resources.length > 0;
      default:
        return true;
    }
  }

  function nextStep() {
    if (!canContinue() || loading) {
      return;
    }

    setDirection(1);
    setStep((previous) => Math.min(previous + 1, 6));
  }

  function previousStep() {
    if (loading) {
      return;
    }

    setDirection(-1);
    setStep((previous) => Math.max(previous - 1, 0));
  }

  async function handleGenerate() {
    if (loading) {
      return;
    }

    if (
      !form.subject.trim() ||
      !form.level ||
      !form.duration ||
      !form.goals.length ||
      !form.resources.length
    ) {
      toast.error("Please complete all required steps.");
      return;
    }

    try {
      setLoading(true);

      const formInput = {
        ...form,
        subject: form.subject.trim(),
      };

      const data = await generateRoadmap(formInput);

      if (!data.roadmap || !Array.isArray(data.roadmap.modules)) {
        throw new Error("Invalid roadmap response.");
      }

      navigate("/generated", {
        state: {
          roadmap: data.roadmap,
          roadmapId: data.roadmapId,
          formInput,
        },
      });

      resetForm();
      toast.success("Your roadmap is ready!");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to generate roadmap. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function renderSingleOptions(options, field) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <OptionCard
            key={option.label}
            {...option}
            selected={form[field] === option.label}
            onClick={() => setField(field, option.label)}
          />
        ))}
      </div>
    );
  }

  function renderMultipleOptions(options, field) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <OptionCard
            key={option}
            label={option}
            selected={form[field].includes(option)}
            onClick={() => toggleOption(field, option)}
          />
        ))}
      </div>
    );
  }

  const summary = [
    { label: "Domain", value: form.subject },
    { label: "Experience", value: form.level },
    { label: "Timeline", value: form.duration },
    { label: "Goals", value: form.goals.join(", ") },
    { label: "Resources", value: form.resources.join(", ") },
    { label: "Constraints", value: form.constraints.join(", ") },
  ];

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <>
            {renderSingleOptions(domains, "subject")}

            <div className="mt-6">
              <label
                htmlFor="custom-domain"
                className="text-sm font-medium text-zinc-300"
              >
                Or enter a custom domain
              </label>

              <input
                id="custom-domain"
                value={form.subject}
                maxLength={120}
                onChange={(e) =>
                  setField("subject", e.target.value)
                }
                placeholder="e.g. Cloud Security Engineering"
                className="mt-3 w-full rounded-xl border
                  border-zinc-800 bg-zinc-950 px-4 py-4
                  text-white outline-none focus:border-violet-400"
              />
            </div>
          </>
        );

      case 1:
        return renderSingleOptions(levels, "level");

      case 2:
        return renderSingleOptions(durations, "duration");

      case 3:
        return renderMultipleOptions(goals, "goals");

      case 4:
        return renderMultipleOptions(resources, "resources");

      case 5:
        return (
          <>
            {renderMultipleOptions(constraints, "constraints")}

            <div className="mt-6 flex gap-2">
              <input
                value={customConstraint}
                maxLength={200}
                onChange={(e) =>
                  setCustomConstraint(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addConstraint();
                  }
                }}
                aria-label="Custom constraint"
                placeholder="Add a custom constraint..."
                className="min-w-0 flex-1 rounded-xl border
                  border-zinc-800 bg-zinc-950 px-4 py-3
                  outline-none focus:border-violet-400"
              />

              <button
                onClick={addConstraint}
                className="flex items-center gap-2 rounded-xl
                  bg-zinc-800 px-4 hover:bg-zinc-700"
              >
                <Plus size={18} />
                Add
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {form.constraints.map((constraint) => (
                <div
                  key={constraint}
                  className="flex items-center gap-2 rounded-full
                    border border-violet-500/20 bg-violet-500/10
                    px-3 py-2 text-sm text-violet-300"
                >
                  {constraint}

                  <button
                    aria-label={`Remove ${constraint}`}
                    onClick={() =>
                      toggleOption("constraints", constraint)
                    }
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </>
        );

      case 6:
        return (
          <div className="grid gap-3 sm:grid-cols-2">
            {summary.map((item, index) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800
                  bg-zinc-900/60 p-5"
              >
                <div className="flex justify-between">
                  <span className="text-xs uppercase tracking-widest text-zinc-500">
                    {item.label}
                  </span>

                  <button
                    onClick={() => {
                      setDirection(-1);
                      setStep(index);
                    }}
                    className="text-xs text-violet-400"
                  >
                    Edit
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                  {item.value || "None selected"}
                </p>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] text-zinc-100">
      <div className="pointer-events-none absolute inset-0 grid-background opacity-40" />

      <div className="pointer-events-none absolute left-1/3 top-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 lg:py-16">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            <Sparkles size={15} />
            AI Roadmap Studio
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Design your learning path.
          </h1>

          <p className="mt-3 text-zinc-500">
            Your ambition. Your timeline. Your roadmap.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)_250px]">
          {/* Left sidebar */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5">
            <div className="mb-5 flex justify-between text-xs text-zinc-400">
              <span>Your progress</span>
              <span className="text-violet-400">{progress}%</span>
            </div>

            <div className="mb-7 h-1.5 overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full rounded-full bg-violet-400"
              />
            </div>

            <div className="grid grid-cols-7 gap-2 lg:grid-cols-1 lg:gap-3">
              {steps.map((item, index) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.label}
                    disabled={index > step || loading}
                    aria-label={item.label}
                    aria-current={index === step ? "step" : undefined}
                    onClick={() => {
                      setDirection(-1);
                      setStep(index);
                    }}
                    className={`flex items-center gap-3 rounded-xl p-3
                      ${
                        index === step
                          ? "bg-violet-500/10 text-violet-300"
                          : index < step
                            ? "text-zinc-300"
                            : "text-zinc-600"
                      }`}
                  >
                    {index < step ? (
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-emerald-400"
                      />
                    ) : (
                      <Icon size={19} className="shrink-0" />
                    )}

                    <span className="hidden text-sm lg:block">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main wizard */}
          <section className="min-w-0 rounded-3xl border border-zinc-800 bg-[#111113] p-5 md:p-8">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: direction * 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -25 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                  Step {step + 1} / {steps.length}
                </p>

                <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
                  {currentStep.title}
                </h2>

                <p className="mb-8 mt-3 text-sm leading-relaxed text-zinc-400">
                  {currentStep.description}
                </p>

                {renderStep()}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-zinc-800 pt-6">
              <button
                onClick={previousStep}
                disabled={step === 0 || loading}
                className="flex items-center gap-2 rounded-xl
                  px-4 py-3 text-sm text-zinc-400
                  hover:bg-zinc-800 disabled:opacity-30"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <button
                disabled={!canContinue() || loading}
                onClick={step === 6 ? handleGenerate : nextStep}
                className="flex items-center gap-2 rounded-xl
                  bg-violet-400 px-5 py-3 text-sm font-semibold
                  text-black transition hover:bg-violet-300
                  disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step === 6 ? (
                  <>
                    Generate roadmap
                    <Sparkles size={18} />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Live summary */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5">
            <div className="flex items-center gap-2">
              <Briefcase size={17} className="text-violet-400" />

              <h3 className="text-sm font-semibold">
                Your learning profile
              </h3>
            </div>

            <div className="mt-6 space-y-5">
              {summary.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-zinc-500">
                    {item.label}
                  </p>

                  <p className="mt-1 break-words text-sm leading-relaxed text-zinc-300">
                    {item.value || "Not selected"}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-violet-500/15 bg-violet-500/5 p-4">
              <Sparkles size={19} className="text-violet-400" />

              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                Gemini will use these preferences to build
                a personalized curriculum with learning
                modules, topics and resources.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* AI generation overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center
              justify-center bg-black/90 px-6 backdrop-blur-xl"
          >
            <div className="w-full max-w-md text-center">
              <div className="relative mx-auto mb-10 flex h-36 w-36 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full
                    border border-dashed border-violet-500/60"
                />

                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-5 rounded-full
                    bg-violet-600/20 blur-xl"
                />

                <div className="relative rounded-3xl border border-violet-500/30 bg-zinc-900 p-6">
                  <BrainCircuit
                    size={45}
                    className="text-violet-400"
                  />
                </div>
              </div>

              <h2 className="text-3xl font-semibold">
                Forging your future.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Gemini is creating your personalized learning
                curriculum based on your preferences.
              </p>

              <div className="mt-8 h-1 overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  animate={{ x: ["-100%", "330%"] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="h-full w-1/3 rounded-full bg-violet-400"
                />
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-500">
                <LoaderCircle size={14} className="animate-spin" />
                Generating your roadmap...
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}