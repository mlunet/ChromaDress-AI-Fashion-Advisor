import { signOut } from "@/features/auth/actions";
import { requireUser } from "@/lib/auth/require-user";

export async function UserMenu() {
  const principal = await requireUser();

  return (
    <>
      <button
        type="button"
        aria-label="Account"
        popoverTarget="account-menu"
        className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-surface"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M5 20a7 7 0 0 1 14 0" />
        </svg>
      </button>

      <div id="account-menu" popover="auto" className="sheet">
        <div className="flex flex-col gap-2 p-4 pb-6">
          <p className="text-xs text-muted">Signed in as</p>
          <p className="mb-2 break-all text-[1.0625rem] font-extrabold">
            {principal.email}
          </p>
          <form action={signOut}>
            <button type="submit" className="button-secondary w-full">
              Sign out
            </button>
          </form>
          <button
            type="button"
            popoverTarget="account-menu"
            popoverTargetAction="hide"
            className="min-h-11 cursor-pointer text-[0.9375rem] text-muted"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}
