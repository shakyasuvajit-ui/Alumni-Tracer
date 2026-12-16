import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    graduationYear: "",
    department: "",
    role: "alumni", // "alumni" | "student"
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

  function handleRoleChange(role) {
    setForm((prev) => ({ ...prev, role }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!form.email.includes("@")) next.email = "Valid university email is required";
    if (!form.graduationYear.trim() || !/^\d{4}$/.test(form.graduationYear.trim())) {
      next.graduationYear = "Enter a valid 4-digit year";
    }
    if (!form.department.trim()) next.department = "Department is required";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      if (form.role === "alumni") {
        navigate("/alumni/profile");
      } else {
        navigate("/dashboard");
      }
    }, 600);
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
        <div className="w-full max-w-md">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-black">
              Access your account
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Use your university email to sign in.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <Input
              label="Full name"
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              label="University email"
              type="email"
              name="email"
              placeholder="name@kusoed.edu.np"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Graduation year"
                type="text"
                name="graduationYear"
                placeholder="2026"
                value={form.graduationYear}
                onChange={handleChange}
                error={errors.graduationYear}
              />
              <Input
                label="Department"
                type="text"
                name="department"
                placeholder="BTech Ed in IT"
                value={form.department}
                onChange={handleChange}
                error={errors.department}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-neutral-600">
                I am a
              </label>
              <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-neutral-300">
                <button
                  type="button"
                  onClick={() => handleRoleChange("alumni")}
                  className={`py-2.5 text-sm font-medium transition ${
                    form.role === "alumni"
                      ? "bg-black text-white"
                      : "bg-white text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  Alumni
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange("student")}
                  className={`border-l border-neutral-300 py-2.5 text-sm font-medium transition ${
                    form.role === "student"
                      ? "bg-black text-white"
                      : "bg-white text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  Current student
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-4 w-full rounded-lg bg-black py-3 text-sm font-medium text-white hover:bg-neutral-800"
              loading={status === "submitting"}
            >
              {status === "submitting" ? "Continuing..." : "Continue"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}