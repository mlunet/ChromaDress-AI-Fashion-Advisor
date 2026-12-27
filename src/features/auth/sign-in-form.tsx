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
          className="rounded-md border border-neutral-400 bg-transparent px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="rounded-md border border-neutral-400 bg-transparent px-3 py-2"
        />
      </label>

      {state?.error && <p role="alert">{state.error}</p>}

      <button
        type="submit"
        className="rounded-md bg-neutral-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
        disabled={isPending}
      >
        Sign in
      </button>
    </form>
  );
}
