import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth/server";

export async function requireUser() {
  await connection();
  const { data } = await auth.getSession();

  if (!data?.user) redirect("/sign-in");

  return data.user;
}
