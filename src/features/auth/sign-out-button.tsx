"use client";

import { useFormStatus } from "react-dom";

export function SignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="button-secondary w-full"
    >
      {pending ? "Signing out..." : "Sign out"}
    </button>
  );
}
