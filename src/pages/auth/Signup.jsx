import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const next = {};
    if (!form.email.includes("@")) next.email = "Valid university email is required";
    if (!form.password.trim()) next.password = "Password is required";
    return next;
  }

  function routeByEmail(email) {
    const normalized = email.trim().toLowerCase();
    if (normalized.includes("admin")) return "/admin/analytics";
    if (normalized.includes("alumni")) return "/alumni/my-profile";
    return "/student/dashboard";
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      navigate(routeByEmail(form.email));
    }, 600);
  }

  function handleGoogleSignIn() {
    setStatus("google");
    setTimeout(() => {
      navigate("/student/dashboard");
    }, 400);
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-12">
      
      <div className="flex flex-col justify-between bg-black px-8 py-12 text-white lg:col-span-5 lg:px-14 lg:py-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white">
            ALUMNI TRACER SYSTEM
          </p>
          <p className="mt-1.5 text-xs text-neutral-400">
            Kathmandu University &middot; Department of STEAM Education
          </p>
        </div>

        <div className="my-16 lg:my-0">
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">
            Where did our graduates actually end up?
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-300">
            Explore verified alumni careers, skills and paths, so you can plan yours with real evidence.
          </p>
        </div>

        <div className="hidden lg:block" />
      </div>

      <div className="flex items-center justify-center px-6 py-12 lg:col-span-7 lg:px-16">
        <div className="w-full max-w-[400px]">
          <div>
            <h1 className="font-display text-[28px] font-bold tracking-tight text-ink">
              Sign in
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Welcome back. Enter your details to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <Input
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@kusoed.edu.np"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />

            <Button
              type="submit"
              size="lg"
              className="mt-2 w-full"
              loading={status === "submitting"}
              disabled={status === "google"}
            >
              {status === "submitting" ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-line/70" />
            <span className="text-xs font-medium text-ink-muted">or</span>
            <span className="h-px flex-1 bg-line/70" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            loading={status === "google"}
            disabled={status === "submitting"}
            onClick={handleGoogleSignIn}
          >
            {status !== "google" && (
              <span
                aria-hidden="true"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-subtle text-[11px] font-bold text-ink"
              >
                G
              </span>
            )}
            <span>Sign in with Google</span>
          </Button>
        </div>
      </div>
    </div>
  );
}