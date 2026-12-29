import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { describe, expect, it, vi } from "vitest";
import { config } from "./proxy";

vi.mock("@/lib/auth/server", () => ({
  auth: { middleware: () => () => undefined },
}));

const isProtected = (url: string) =>
  unstable_doesMiddlewareMatch({ config, url, nextConfig: {} });

describe("proxy matcher", () => {
  it.each([
    "/manifest.webmanifest",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/favicon.ico",
  ])("lets %s through without a session", (url) => {
    expect(isProtected(url)).toBe(false);
  });

  it.each(["/wardrobe", "/analyze", "/api/images/1"])("protects %s", (url) => {
    expect(isProtected(url)).toBe(true);
  });
});
