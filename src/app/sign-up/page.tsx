"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [role, setRole] = useState<"customer" | "technician">("customer");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      setError(
        "Password must contain at least 6 characters, one uppercase and one lowercase letter.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const signUpData = {
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      };

      const { error: signUpError } = await authClient.signUp.email(
        signUpData as Parameters<typeof authClient.signUp.email>[0],
      );

      if (signUpError) {
        setError(signUpError.message || "Unable to create account.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google Signup
  const handleGoogleSignUp = async () => {
    setError("");

    try {
      setGoogleLoading(true);

      const { error: googleError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/sign-up",
        additionalData: {
          role: role,
        },
      });

      if (googleError) {
        setError(googleError.message || "Google sign up failed.");
        setGoogleLoading(false);
      }
    } catch {
      setError("Unable to sign up with Google. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F5F7] px-4 py-12 transition-colors duration-300 dark:bg-[#101C26]">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl transition-colors duration-300 dark:border-[#294354] dark:bg-[#172B3A]">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-3xl font-bold tracking-tight text-[#172B3A] dark:text-white"
          >
            Fix<span className="text-[#36B8C5]">Mate</span>
          </Link>

          <h1 className="mt-6 text-2xl font-bold text-[#172B3A] dark:text-white">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Join FixMate and get your repair journey started.
          </p>
        </div>

        {/* Google Sign Up */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={googleLoading || loading}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 font-semibold text-[#172B3A] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-[#101C26] dark:text-white dark:hover:bg-[#203B4D]"
        >
          {googleLoading ? (
            "Connecting to Google..."
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                  transform="translate(0 4)"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.98 46.98 31.8 46.98 24.55Z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59a14.4 14.4 0 0 1-.75-4.59c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.91 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                />
              </svg>
              Continue with Google
            </>
          )}
        </button>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-600" />

          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
            OR SIGN UP WITH EMAIL
          </span>

          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-600" />
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSignUp} className="space-y-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              minLength={2}
              autoComplete="name"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#36B8C5] focus:ring-2 focus:ring-[#36B8C5]/20 dark:border-slate-600 dark:bg-[#101C26] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36B8C5]"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#36B8C5] focus:ring-2 focus:ring-[#36B8C5]/20 dark:border-slate-600 dark:bg-[#101C26] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36B8C5]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                required
                autoComplete="new-password"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#36B8C5] focus:ring-2 focus:ring-[#36B8C5]/20 dark:border-slate-600 dark:bg-[#101C26] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36B8C5]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#239BA7] hover:text-[#172B3A] dark:text-[#36B8C5] dark:hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Minimum 6 characters, including uppercase and lowercase letters.
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Confirm Password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                autoComplete="new-password"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#36B8C5] focus:ring-2 focus:ring-[#36B8C5]/20 dark:border-slate-600 dark:bg-[#101C26] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#36B8C5]"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#239BA7] hover:text-[#172B3A] dark:text-[#36B8C5] dark:hover:text-white"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Account Role */}
          <div>
            <label className="mb-3 block text-sm font-medium text-slate-700 dark:text-slate-200">
              I want to join as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("customer")}
                aria-pressed={role === "customer"}
                className={`rounded-lg border p-4 text-left transition ${
                  role === "customer"
                    ? "border-[#36B8C5] bg-[#36B8C5]/10 text-[#172B3A] dark:text-white"
                    : "border-slate-300 text-slate-600 hover:border-slate-400 dark:border-slate-600 dark:text-slate-300 dark:hover:border-slate-400"
                }`}
              >
                <span className="block font-semibold">Customer</span>
                <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                  Find repair services
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRole("technician")}
                aria-pressed={role === "technician"}
                className={`rounded-lg border p-4 text-left transition ${
                  role === "technician"
                    ? "border-[#36B8C5] bg-[#36B8C5]/10 text-[#172B3A] dark:text-white"
                    : "border-slate-300 text-slate-600 hover:border-slate-400 dark:border-slate-600 dark:text-slate-300 dark:hover:border-slate-400"
                }`}
              >
                <span className="block font-semibold">Technician</span>
                <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                  Offer repair services
                </span>
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:border dark:border-red-400/20 dark:bg-red-950/40 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full rounded-lg bg-[#172B3A] px-4 py-3 font-semibold text-white transition hover:bg-[#244457] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#36B8C5] dark:text-[#101C26] dark:hover:bg-[#58CDD6]"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-[#239BA7] hover:underline dark:text-[#36B8C5]"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
