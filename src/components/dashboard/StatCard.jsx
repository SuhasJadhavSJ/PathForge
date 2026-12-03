
export default function StatCard({
  label,
  value,
  icon: Icon,
  description,
  color = "#a78bfa",
}) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 transition hover:border-white/15">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-muted">
          {label}
        </p>

        <div
          style={{
            color,
            backgroundColor: `${color}15`,
          }}
          className="flex h-10 w-10 items-center justify-center rounded-xl"
        >
          <Icon size={20} />
        </div>

      </div>

      <p className="mt-5 font-display text-4xl font-semibold tracking-tight">
        {value}
      </p>

      <p className="mt-2 text-xs text-muted">
        {description}
      </p>

    </article>
  );
}
