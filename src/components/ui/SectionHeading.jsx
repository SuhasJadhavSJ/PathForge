
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  return (
    <div
      className={`
        max-w-3xl
        ${align === "center"
          ? "mx-auto text-center"
          : "text-left"}
      `}
    >
      {eyebrow && (
        <span
          className="
            text-xs font-semibold uppercase
            tracking-[0.25em] text-primary
          "
        >
          {eyebrow}
        </span>
      )}

      <h2
        className="
          mt-4 font-display text-3xl
          font-semibold tracking-tight
          text-foreground md:text-5xl
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mt-5 text-base leading-relaxed
            text-muted md:text-lg
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}
