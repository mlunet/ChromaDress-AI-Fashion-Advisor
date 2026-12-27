import { describe, expect, it } from "vitest";
import { parseCredentials } from "@/features/auth/credentials";

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
};

describe("parseCredentials", () => {
  it("returns email and password when valid", () => {
    const input = { email: "me@example.com", password: "secret123" };
    expect(parseCredentials(form(input))).toEqual(input);
  });

  it("rejects an invalid email", () => {
    expect(parseCredentials(form({ email: "me", password: "x" }))).toBeNull();
  });

  it("rejects an empty password", () => {
    const input = { email: "me@example.com", password: "" };
    expect(parseCredentials(form(input))).toBeNull();
  });

  it("rejects missing fields", () => {
    expect(parseCredentials(new FormData())).toBeNull();
  });
});
