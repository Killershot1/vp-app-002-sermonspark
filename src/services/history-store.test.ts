import { describe, expect, it } from "vitest";
import { createHistoryStore } from "./history-store";

describe("createHistoryStore", () => {
  it("stores new generations newest first in memory", async () => {
    const store = createHistoryStore();

    await store.add({
      prompt: "first prompt",
      result: "first result",
      createdAt: "2026-05-20T08:00:00.000Z",
    });
    await store.add({
      prompt: "second prompt",
      result: "second result",
      createdAt: "2026-05-20T09:00:00.000Z",
    });

    await expect(store.list()).resolves.toEqual([
      expect.objectContaining({ prompt: "second prompt" }),
      expect.objectContaining({ prompt: "first prompt" }),
    ]);
  });

  it("keeps the local item even when remote persistence fails", async () => {
    const store = createHistoryStore({
      persistRemote: async () => {
        throw new Error("offline");
      },
    });

    await store.add({
      prompt: "offline prompt",
      result: "offline result",
      createdAt: "2026-05-20T08:00:00.000Z",
    });

    await expect(store.list()).resolves.toHaveLength(1);
  });
});

