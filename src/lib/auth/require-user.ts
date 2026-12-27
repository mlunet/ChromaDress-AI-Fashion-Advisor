import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";

export async function requireUser() {
  const { data } = await auth.getSession();

  if (!data?.user) redirect("/sign-in");

  return data.user;
}
