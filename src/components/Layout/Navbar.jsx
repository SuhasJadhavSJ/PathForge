
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Menu,
  X,
  LayoutDashboard,
  UserRound,
  LogOut,
  ChevronDown,
} from "lucide-react";

import toast from "react-hot-toast";
import Logo from "../ui/Logo";
import { useAuthStore } from "../../context/AuthStore";

const links = [
  { label: "Explore", path: "/explore" },
  { label: "Create roadmap", path: "/create" },
  { label: "About", path: "/about" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdown(false);
    setOpen(false);
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        sticky top-0 z-50
        border-b border-white/[0.06]
        bg-background/85 backdrop-blur-xl
      "
    >
      <nav
        className="
          mx-auto flex h-18 max-w-7xl
          items-center justify-between
          px-5 lg:px-10
        "
      >
        <Logo />

        {/* Desktop navigation */}

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop authentication */}

        <div className="hidden items-center gap-4 md:flex">
          {token ? (
            <div className="relative">
              <button
                onClick={() => setDropdown(!dropdown)}
                aria-expanded={dropdown}
                className="
                  flex items-center gap-2 rounded-xl
                  border border-border bg-surface
                  px-4 py-2.5 text-sm
                  hover:bg-surface-hover
                "
              >
                <UserRound size={17} />
                Account
                <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {dropdown && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="
                      absolute right-0 top-14 w-52
                      rounded-xl border border-border
                      bg-surface p-2 shadow-2xl
                    "
                  >
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdown(false)}
                      className="
                        flex items-center gap-3 rounded-lg
                        p-3 text-sm text-muted
                        hover:bg-white/5 hover:text-white
                      "
                    >
                      <LayoutDashboard size={17} />
                      Dashboard
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setDropdown(false)}
                      className="
                        flex items-center gap-3 rounded-lg
                        p-3 text-sm text-muted
                        hover:bg-white/5 hover:text-white
                      "
                    >
                      <UserRound size={17} />
                      Profile
                    </Link>

                    <div className="my-1 border-t border-border" />

                    <button
                      onClick={handleLogout}
                      className="
                        flex w-full items-center gap-3
                        rounded-lg p-3 text-sm
                        text-danger hover:bg-danger/10
                      "
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-muted hover:text-white"
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className="
                  flex items-center gap-2 rounded-xl
                  bg-primary px-5 py-2.5
                  text-sm font-semibold text-background
                  transition hover:bg-primary-hover
                "
              >
                Get started
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile navigation */}

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="
            rounded-lg border border-border
            p-2.5 text-foreground md:hidden
          "
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="
              overflow-hidden border-t
              border-border bg-background md:hidden
            "
          >
            <div className="flex flex-col gap-3 p-5">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="
                    rounded-lg p-3 text-muted
                    hover:bg-surface hover:text-white
                  "
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-border" />

              {token ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="p-3"
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="p-3"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="rounded-xl bg-danger/10 p-3 text-danger"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-border p-3 text-center"
                  >
                    Sign in
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="
                      rounded-xl bg-primary p-3
                      text-center font-semibold text-background
                    "
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
