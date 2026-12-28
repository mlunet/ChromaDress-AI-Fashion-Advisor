import { SignInForm } from "@/features/auth/sign-in-form";
import { SignInIllustration } from "@/features/auth/sign-in-illustration";

export default function SignIn() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col px-4 pt-2 pb-6">
      <div className="flex flex-1 flex-col md:justify-center">
        <SignInIllustration />

        <h1 className="mt-3.5 text-center text-[2.125rem] leading-tight font-extrabold tracking-tight">
          ChromaDress
        </h1>
        <p className="mt-1.5 mb-5 text-center text-sm text-muted">
          Find what goes together in your wardrobe.
        </p>

        <SignInForm />
      </div>

      <p className="pt-6 text-center text-xs text-muted">
        Accounts are by invitation.
      </p>
    </main>
  );
}
