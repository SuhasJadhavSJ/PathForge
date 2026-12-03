
import { Waypoints } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      aria-label="PathForge home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <div
        className="
          flex h-9 w-9 items-center justify-center
          rounded-xl bg-primary text-background
        "
      >
        <Waypoints size={22} strokeWidth={2.3} />
      </div>

      <span
        className="
          font-display text-xl font-bold
          tracking-tight text-foreground
        "
      >
        pathforge
        <span className="text-primary">.</span>
      </span>
    </Link>
  );
}
