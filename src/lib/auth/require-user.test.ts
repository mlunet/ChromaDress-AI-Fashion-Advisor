import { beforeEach, describe, expect, it, vi } from "vitest";
import { requireUser } from "@/lib/auth/require-user";

const getSession = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/server", () => ({ auth: { getSession } }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
}));

describe("requireUser", () => {
  beforeEach(() => getSession.mockReset());

  it("returns the signed-in user", async () => {
    const user = { id: "1", email: "me@example.com" };
    getSession.mockResolvedValue({ data: { user } });
    await expect(requireUser()).resolves.toEqual(user);
  });

  it("redirects to sign-in without a session", async () => {
    getSession.mockResolvedValue({ data: null });
    await expect(requireUser()).rejects.toThrow("redirect:/sign-in");
  });
});
