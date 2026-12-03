
import { LoaderCircle } from "lucide-react";

const variants = {
  primary:
    "bg-primary text-background hover:bg-primary-hover",

  secondary:
    "bg-surface border border-border text-foreground hover:bg-surface-hover",

  ghost:
    "text-muted hover:text-foreground hover:bg-white/5",

  danger:
    "bg-danger/10 text-danger border border-danger/20 hover:bg-danger/20",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-semibold
        transition-all duration-200
        active:scale-[0.97]
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <LoaderCircle
          className="animate-spin"
          size={18}
        />
      )}

      {children}
    </button>
  );
}
