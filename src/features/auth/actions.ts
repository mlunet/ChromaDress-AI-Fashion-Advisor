"use server";

import { redirect } from "next/navigation";
import { parseCredentials } from "@/features/auth/credentials";
import { auth } from "@/lib/auth/server";

export type SignInState = { error: string } | null;

export async function signIn(
  _previousState: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const credentials = parseCredentials(formData);

  if (!credentials) {
    return {
      error: "Invalid email or password",
    };
  }

  try {
    const result = await auth.signIn.email(credentials);

    if (result.error) {
      return {
        error: "Invalid email or password",
      };
    }
  } catch {
    return {
      error: "Error during sign-in.",
    };
  }

  redirect("/wardrobe");
}

export async function signOut() {
  await auth.signOut();

  redirect("/sign-in");
}
