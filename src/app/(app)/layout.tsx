import { type ReactNode, Suspense } from "react";
import { BottomBar, BottomBarLinks } from "@/features/navigation/bottom-bar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl flex-1">{children}</div>
      <Suspense fallback={<BottomBarLinks active={null} />}>
        <BottomBar />
      </Suspense>
    </>
  );
}
