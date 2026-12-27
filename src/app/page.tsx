import Link from "next/link";
import { Suspense } from "react";
import { UserMenu } from "@/features/auth/user-menu";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">ChromaDress</h1>
      <Link href="/analyze" className="underline">
        Analyze a garment
      </Link>
      <Suspense fallback={<p>Loading…</p>}>
        <UserMenu />
      </Suspense>
    </main>
  );
}
