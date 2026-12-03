
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { Mail, LockKeyhole, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/Auth/AuthInput";
import Button from "../components/ui/Button";

import { loginUser } from "../api/authApi";
import { useAuthStore } from "../context/AuthStore";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const setToken = useAuthStore((state) => state.setToken);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const data = await loginUser({
        email: email.trim(),
        password,
      });

      if (!data.token) {
        throw new Error("Authentication token was not returned.");
      }

      setToken(data.token);

      toast.success("Welcome back!");

      const destination =
        location.state?.from || "/dashboard";

      navigate(destination, { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to sign in. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back."
      description="Sign in to continue building your future."
    >

      <form onSubmit={handleLogin} className="space-y-6">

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
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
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
          {loading ? "Signing in..." : "Sign in"}

          {!loading && <ArrowRight size={18} />}
        </Button>

      </form>

      <p className="mt-8 text-center text-sm text-muted">
        New to PathForge?{" "}

        <Link
          to="/register" state={location.state}
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>

    </AuthLayout>
  );
}
