"use client";

import { useActionState, useState } from "react";
import { signIn } from "@/features/auth/actions";
import { EyeIcon, EyeOffIcon } from "@/features/auth/password-icons";

export function SignInForm() {
  const [state, formAction, isPending] = useActionState(signIn, null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          defaultValue={state?.email ?? ""}
          className="field"
        />
      </label>

      <div className="flex flex-col gap-1 text-sm">
        <label htmlFor="password">Password</label>
        <div className="flex items-center rounded-[0.875rem] bg-surface has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-foreground">
          <input
            id="password"
            type={isPasswordVisible ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            required
            className="field min-w-0 flex-1 focus-visible:outline-none"
          />
          <button
            type="button"
            aria-label="Show password"
            aria-pressed={isPasswordVisible}
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted"
          >
            {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
      </div>

      {state?.error && (
        <p
          role="alert"
          className="flex items-start gap-2 text-sm font-extrabold"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="shrink-0"
          >
            <path d="M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 8v4M12 16h.01" />
          </svg>
          {state.error}
        </p>
      )}

      <button type="submit" className="button-primary" disabled={isPending}>
        {isPending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
