
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Route,
  PlusCircle,
  Compass,
  UserRound,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import Logo from "../components/ui/Logo";
import { useAuthStore } from "../context/AuthStore";

const navigation = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My roadmaps",
    path: "/my-roadmaps",
    icon: Route,
  },
  {
    label: "Create roadmap",
    path: "/create",
    icon: PlusCircle,
  },
  {
    label: "Explore",
    path: "/explore",
    icon: Compass,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export default function DashboardLayout({ children }) {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Mobile header */}

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur-xl lg:hidden">

        <Logo />

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="rounded-lg border border-border p-2"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

      </header>

      {open && (
        <button
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-64 flex-col border-r border-border
          bg-[#0d0d10] p-5 transition-transform
          duration-300 lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        <div className="mb-12 flex items-center justify-between px-2 pt-3">

          <Logo />

          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden"
          >
            <X size={18} />
          </button>

        </div>

        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          Workspace
        </p>

        <nav className="space-y-1">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `
                    flex items-center gap-3 rounded-xl
                    px-3 py-3 text-sm font-medium
                    transition-colors
                    ${isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted hover:bg-white/5 hover:text-foreground"}
                  `
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}

        </nav>

        <div className="mt-auto">

          <div className="mb-5 rounded-xl border border-primary/15 bg-primary/5 p-4">

            <p className="text-xs font-semibold text-primary">
              KEEP LEARNING
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              Discover your next learning opportunity.
            </p>

            <Link
              to="/explore"
              className="mt-3 flex items-center gap-2 text-xs font-medium text-primary"
            >
              Explore paths
              <ArrowUpRight size={14} />
            </Link>

          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted hover:bg-danger/10 hover:text-danger"
          >
            <LogOut size={18} />
            Sign out
          </button>

        </div>

      </aside>

      {/* Workspace content */}

      <main className="min-h-screen lg:ml-64">

        <div className="mx-auto max-w-[1600px] p-5 sm:p-8 xl:p-10">
          {children}
        </div>

      </main>

    </div>
  );
}
