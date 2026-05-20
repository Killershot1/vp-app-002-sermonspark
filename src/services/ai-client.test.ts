import { describe, expect, it, vi } from "vitest";
import { ApiError, generateAiResponse } from "./ai-client";

describe("generateAiResponse", () => {
  it("posts prompts to the AI proxy and returns the generated result", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ result: "A clear generated prayer." }),
    });

    const result = await generateAiResponse(
      {
        proxyUrl: "https://ai-proxy.visionpixels.autos/api/generate",
        prompt: "Pray for courage",
        systemPrompt: "You generate personal prayers.",
        maxTokens: 700,
      },
      fetchMock,
    );

    expect(result).toBe("A clear generated prayer.");
    expect(fetchMock).toHaveBeenCalledWith(
      "https://ai-proxy.visionpixels.autos/api/generate",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Pray for courage",
          systemPrompt: "You generate personal prayers.",
          maxTokens: 700,
        }),
      }),
    );
  });

  it("throws a typed API error with a friendly message when the proxy fails", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({ error: "Model unavailable" }),
    });

    await expect(
      generateAiResponse(
        {
          proxyUrl: "https://ai-proxy.visionpixels.autos/api/generate",
          prompt: "Help",
          systemPrompt: "You help.",
        },
        fetchMock,
      ),
    ).rejects.toEqual(new ApiError("Model unavailable", 503));
  });
});

