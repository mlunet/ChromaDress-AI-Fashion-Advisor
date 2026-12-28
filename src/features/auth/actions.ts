"use server";

import { redirect } from "next/navigation";
import { parseCredentials } from "@/features/auth/credentials";
import { auth } from "@/lib/auth/server";

export type SignInState = {
  error: string;
  email: string;
} | null;

export async function signIn(
  _previousState: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const emailValue = formData.get("email");
  const email = typeof emailValue === "string" ? emailValue : "";

  const credentials = parseCredentials(formData);

  if (!credentials) {
    return {
      error: "Wrong email or password. Try again.",
      email,
    };
  }

  try {
    const result = await auth.signIn.email(credentials);

    if (result.error) {
      return {
        error: "Wrong email or password. Try again.",
        email,
      };
    }
  } catch {
    return {
      error: "Couldn't sign in. Check your connection and try again.",
      email,
    };
  }

  redirect("/wardrobe");
}

export async function signOut() {
  await auth.signOut();

  redirect("/sign-in");
}
