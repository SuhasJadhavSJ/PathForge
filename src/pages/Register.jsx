
import { useState } from "react";
import {
  useNavigate,
  useLocation,Link
} from "react-router-dom";

import {
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Check,
} from "lucide-react";

import toast from "react-hot-toast";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/Auth/AuthInput";
import Button from "../components/ui/Button";

import { registerUser } from "../api/authApi";
import { useAuthStore } from "../context/AuthStore";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const setToken = useAuthStore((state) => state.setToken);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "Contains a letter",
      valid: /[a-zA-Z]/.test(password),
    },
    {
      label: "Contains a number",
      valid: /[0-9]/.test(password),
    },
  ];

  const validPassword = requirements.every(
    (requirement) => requirement.valid
  );

  const handleRegister = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!validPassword) {
      setError("Please meet the password requirements.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const data = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (!data.token) {
        throw new Error("Authentication token was not returned.");
      }

      setToken(data.token);

      toast.success("Your account has been created!");

      navigate(location.state?.from || "/dashboard", {
  replace: true,
});

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create your account."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forge your future."
      description="Create your account and start your personalized learning journey."
    >

      <form onSubmit={handleRegister} className="space-y-5">

        <AuthInput
          label="Full name"
          icon={UserRound}
          placeholder="Enter your full name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <AuthInput
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <AuthInput
          label="Password"
          icon={LockKeyhole}
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <div className="grid gap-2 sm:grid-cols-2">
          {requirements.map((requirement) => (
            <div
              key={requirement.label}
              className={`
                flex items-center gap-2 text-xs
                ${requirement.valid
                  ? "text-success"
                  : "text-muted"}
              `}
            >
              <Check size={14} />
              {requirement.label}
            </div>
          ))}
        </div>

        <AuthInput
          label="Confirm password"
          icon={LockKeyhole}
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) =>
            setConfirmPassword(event.target.value)
          }
          required
        />

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-danger/20 bg-danger/10 p-4 text-sm text-danger"
          >
            {error}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          loading={loading}
          className="w-full"
        >
          {loading ? "Creating account..." : "Create account"}

          {!loading && <ArrowRight size={18} />}
        </Button>

      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>

    </AuthLayout>
  );
}
