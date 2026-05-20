import { describe, expect, it } from "vitest";
import { createUsageTracker } from "./usage";

describe("createUsageTracker", () => {
  it("allows free daily uses, records consumption, and resets on a new day", () => {
    let now = new Date("2026-05-20T08:00:00.000Z");
    const tracker = createUsageTracker({
      freeUsesPerDay: 2,
      now: () => now,
    });

    expect(tracker.canUse()).toBe(true);
    tracker.recordUse();
    tracker.recordUse();
    expect(tracker.canUse()).toBe(false);

    now = new Date("2026-05-21T08:00:00.000Z");
    expect(tracker.canUse()).toBe(true);
    expect(tracker.getRemainingUses()).toBe(2);
  });

  it("adds rewarded uses before spending paid or daily allowance", () => {
    const tracker = createUsageTracker({
      freeUsesPerDay: 0,
      now: () => new Date("2026-05-20T08:00:00.000Z"),
    });

    expect(tracker.canUse()).toBe(false);
    tracker.grantRewardedUses(5);
    tracker.recordUse();

    expect(tracker.canUse()).toBe(true);
    expect(tracker.getRemainingUses()).toBe(4);
  });
});

