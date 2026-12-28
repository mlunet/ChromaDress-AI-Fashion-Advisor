import { beforeEach, describe, expect, it, vi } from "vitest";
import { signIn } from "@/features/auth/actions";

const mocks = vi.hoisted(() => ({
  signInEmail: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/auth/server", () => ({
  auth: { signIn: { email: mocks.signInEmail } },
}));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));

function buildForm(email = "anna@example.com", password = "secret-password") {
  const form = new FormData();
  form.set("email", email);
  form.set("password", password);
  return form;
}

describe("signIn", () => {
  beforeEach(() => vi.resetAllMocks());

  it("keeps the email when the password is wrong", async () => {
    mocks.signInEmail.mockResolvedValue({ error: { status: 401 } });

    const state = await signIn(null, buildForm());

    expect(state).toEqual({
      error: "Wrong email or password. Try again.",
      email: "anna@example.com",
    });
  });

  it("keeps the email when the request fails", async () => {
    mocks.signInEmail.mockRejectedValue(new Error("offline"));

    const state = await signIn(null, buildForm());

    expect(state).toEqual({
      error: "Couldn't sign in. Check your connection and try again.",
      email: "anna@example.com",
    });
  });

  // "anna@localhost" passes the browser check but not the server one
  it("keeps the email when the server rejects its format", async () => {
    const state = await signIn(null, buildForm("anna@localhost"));

    expect(state).toEqual({
      error: "Wrong email or password. Try again.",
      email: "anna@localhost",
    });
    expect(mocks.signInEmail).not.toHaveBeenCalled();
  });

  it("never sends the password back", async () => {
    mocks.signInEmail.mockResolvedValue({ error: { status: 401 } });

    const state = await signIn(null, buildForm());

    expect(JSON.stringify(state)).not.toContain("secret-password");
  });

  it("goes to the wardrobe after a successful sign-in", async () => {
    mocks.signInEmail.mockResolvedValue({ error: null });

    await signIn(null, buildForm());

    expect(mocks.redirect).toHaveBeenCalledWith("/wardrobe");
  });
});
