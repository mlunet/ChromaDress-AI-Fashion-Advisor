"use client";

import { useActionState } from "react";
import { signIn } from "@/features/auth/actions";

export function SignInForm() {
  const [state, formAction, isPending] = useActionState(signIn, null);

  return (
    <form action={formAction} className="flex w-full max-w-sm flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="field"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="field"
        />
      </label>

      {state?.error && <p role="alert">{state.error}</p>}

      <button type="submit" className="button-primary" disabled={isPending}>
        Sign in
      </button>
    </form>
  );
}
