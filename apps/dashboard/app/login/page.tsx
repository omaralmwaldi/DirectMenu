"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "../../lib/auth-client";

type Mode = "signin" | "signup";

const inputClass =
  "h-10 rounded-input border border-border-subtle bg-surface-card px-4 text-base outline-none focus:border-primary";

const labelClass =
  "text-xs font-semibold uppercase tracking-wider text-muted";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result =
      mode === "signup"
        ? await signUp.email({ name, email, password })
        : await signIn.email({ email, password });

    setLoading(false);

    if (result.error) {
      setError(result.error.message ?? "Something went wrong.");
      return;
    }

    // Session cookie is set — land on the dashboard.
    router.push("/");
    router.refresh();
  }

  return (
    <div className="grid min-h-screen place-items-center p-6">
      {/* for login/signUp Card */}
      <div className="w-full max-w-sm rounded-card bg-surface-card p-8 shadow-card">
        {/* card header */}
        <h1 className="text-2xl text-center font-bold">
          {mode === "signup" ? "Create your account" : "Login to your account"}
        </h1>
        <p className="mt-1 mb-8 text-sm text-center text-muted">
          {mode === "signup"
            ? "Set up your DirectMenu restaurant account."
            : "Sign in to your DirectMenu dashboard."}
        </p>

        {error && <p className="mb-4 text-sm text-error">{error}</p>}

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {mode === "signup" && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                id="name"
                type="text"
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              id="password"
              type="password"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />
          </div>

          <button
            className="mt-2 h-14 rounded-input bg-primary text-base font-semibold text-on-primary disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait…"
              : mode === "signup"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          {mode === "signup" ? "Already have an account? " : "New to DirectMenu? "}
          <button
            className="font-semibold text-primary"
            type="button"
            onClick={() => {
              setMode(mode === "signup" ? "signin" : "signup");
              setError(null);
            }}
          >
            {mode === "signup" ? "Sign in" : "Create one"}
          </button>
        </p>
      </div>
    </div>
  );
}
