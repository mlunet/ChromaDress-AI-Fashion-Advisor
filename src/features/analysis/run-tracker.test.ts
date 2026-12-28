import { describe, expect, it } from "vitest";
import { createRunTracker } from "@/features/analysis/run-tracker";

describe("createRunTracker", () => {
  it("keeps a new run current", () => {
    const isCurrent = createRunTracker().start();

    expect(isCurrent()).toBe(true);
  });

  it("makes the run stale after cancel", () => {
    const tracker = createRunTracker();
    const isCurrent = tracker.start();

    tracker.cancel();

    expect(isCurrent()).toBe(false);
  });

  it("makes the previous run stale when a new one starts", () => {
    const tracker = createRunTracker();
    const first = tracker.start();
    const second = tracker.start();

    expect(first()).toBe(false);
    expect(second()).toBe(true);
  });
});
