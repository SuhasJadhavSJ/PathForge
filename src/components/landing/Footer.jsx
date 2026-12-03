
import { Link } from "react-router-dom";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo />

            <p className="mt-5 text-sm leading-relaxed text-muted">
              Personalized learning journeys powered by AI.
              Built for curious minds and ambitious futures.
            </p>
          </div>

          <div className="flex flex-wrap gap-14">
            <div className="flex flex-col gap-3 text-sm text-muted">
              <h3 className="mb-2 font-semibold text-foreground">
                Platform
              </h3>

              <Link to="/create">Create roadmap</Link>
              <Link to="/explore">Explore roadmaps</Link>
              <Link to="/dashboard">Dashboard</Link>
            </div>

            <div className="flex flex-col gap-3 text-sm text-muted">
              <h3 className="mb-2 font-semibold text-foreground">
                PathForge
              </h3>

              <Link to="/about">About</Link>
              <Link to="/login">Sign in</Link>
              <Link to="/register">Get started</Link>
            </div>
          </div>
        </div>

        <div
          className="
            mt-12 flex flex-wrap justify-between gap-4
            border-t border-border pt-6 text-xs text-muted
          "
        >
          <span>
            © {new Date().getFullYear()} PathForge.
          </span>

          <span>
            Designed for lifelong learning.
          </span>
        </div>
      </div>
    </footer>
  );
}
