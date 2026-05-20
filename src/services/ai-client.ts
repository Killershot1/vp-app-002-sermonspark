export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type GenerateAiRequest = {
  proxyUrl: string;
  prompt: string;
  systemPrompt: string;
  maxTokens?: number;
  signal?: AbortSignal;
};

type FetchLike = typeof fetch;

type AiProxyResponse = {
  result?: string;
  error?: string;
};

export async function generateAiResponse(
  request: GenerateAiRequest,
  fetcher: FetchLike = fetch,
): Promise<string> {
  const response = await fetcher(request.proxyUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: request.prompt,
      systemPrompt: request.systemPrompt,
      maxTokens: request.maxTokens ?? 1000,
    }),
    signal: request.signal,
  });

  const data = (await response.json().catch(() => ({}))) as AiProxyResponse;

  if (!response.ok) {
    throw new ApiError(data.error || "AI generation failed", response.status);
  }

  if (!data.result || typeof data.result !== "string") {
    throw new ApiError("AI proxy returned an empty response", response.status);
  }

  return data.result;
}

