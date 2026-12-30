import { beforeEach, describe, expect, it, vi } from "vitest";
import { requireUser } from "@/lib/auth/require-user";

const getSession = vi.hoisted(() => vi.fn());
const connection = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/server", () => ({ auth: { getSession } }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
}));
vi.mock("next/server", () => ({ connection }));

describe("requireUser", () => {
  beforeEach(() => {
    getSession.mockReset();
    connection.mockReset();
  });

  it("returns the signed-in user", async () => {
    const user = { id: "1", email: "me@example.com" };
    getSession.mockResolvedValue({ data: { user } });
    await expect(requireUser()).resolves.toEqual(user);
  });

  it("redirects to sign-in without a session", async () => {
    getSession.mockResolvedValue({ data: null });
    await expect(requireUser()).rejects.toThrow("redirect:/sign-in");
  });

  it("waits for a real request before reading the session", async () => {
    let startRequest = () => {};
    connection.mockReturnValue(
      new Promise<void>((resolve) => {
        startRequest = resolve;
      }),
    );
    getSession.mockResolvedValue({ data: { user: { id: "1" } } });

    const result = requireUser();
    expect(getSession).not.toHaveBeenCalled();

    startRequest();
    await result;
    expect(getSession).toHaveBeenCalledOnce();
  });
});
