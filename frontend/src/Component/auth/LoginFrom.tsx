import { Link } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import { useLogin } from "../../features/Auth/useLogin";

export default function LoginForm() {
  const [email, setEmail] = useState("student@test.com");
  const [password, setPassword] = useState("123456789");
  const { login, isPending } = useLogin();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password) return;

    login(
      { email: email.trim(), password },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
        },
      },
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-sm flex-col py-10"
    >
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-semibold text-[#49BBBD] sm:text-4xl">
          Login
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Welcome back! Please login to continue.
        </p>
      </div>

      <div className="mb-6 flex w-full items-center gap-2 rounded-full bg-[#49bbbd55] p-1.5">
        <span className="flex h-10 flex-1 items-center justify-center rounded-full bg-[#49BBBD] text-sm font-semibold text-white shadow-sm">
          Login
        </span>
        <Link
          to="/register"
          className="flex h-10 flex-1 items-center justify-center rounded-full text-sm font-semibold text-white/80 transition-colors hover:text-white"
        >
          Register
        </Link>
      </div>

      <div className="flex h-12 w-full items-center rounded-full border border-gray-300/60 pl-5 transition-all focus-within:border-[#49BBBD] focus-within:ring-1 focus-within:ring-[#49BBBD]/40">
        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-full w-full bg-transparent pr-4 text-sm text-gray-600 outline-none placeholder:text-gray-400"
          autoComplete="email"
          required
          disabled={isPending}
        />
      </div>

      <div className="mt-4 flex h-12 w-full items-center rounded-full border border-gray-300/60 pl-5 transition-all focus-within:border-[#49BBBD] focus-within:ring-1 focus-within:ring-[#49BBBD]/40">
        <input
          type="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-full w-full bg-transparent pr-4 text-sm text-gray-600 outline-none placeholder:text-gray-400"
          autoComplete="current-password"
          required
          disabled={isPending}
        />
      </div>

      <button
        type="submit"
        className="mt-7 h-11 w-full rounded-full bg-[#49BBBD] font-medium text-white transition-all hover:bg-[#3da9ab] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
      >
        {isPending ? "Logging in..." : "Login"}
      </button>

      <p className="mt-5 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-[#49BBBD] hover:underline"
        >
          Register
        </Link>
      </p>
    </form>
  );
}
