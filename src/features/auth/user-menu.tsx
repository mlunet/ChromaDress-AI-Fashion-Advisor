import { signOut } from "@/features/auth/actions";
import { requireUser } from "@/lib/auth/require-user";

export async function UserMenu() {
  const principal = await requireUser();

  return (
    <div>
      <p>{principal.email}</p>

      <form action={signOut}>
        <button type="submit">Sign out</button>
      </form>
    </div>
  );
}
