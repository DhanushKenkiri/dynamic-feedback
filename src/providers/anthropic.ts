import type { AIConfig } from "../types";

export async function askAnthropic(config: AIConfig, prompt: string): Promise<string> {
  const endpoint = config.endpoint ?? "https://api.anthropic.com/v1/messages";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": config.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: config.model ?? "claude-3-5-haiku-latest",
      max_tokens: config.maxTokens ?? 180,
      temperature: config.temperature ?? 0.2,
      system: config.systemPrompt ?? "You are a UX feedback assistant. Respond in plain concise text.",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Anthropic error ${res.status}`);
  }

  const json = (await res.json()) as {
    content?: Array<{ text?: string }>;
  };
  return json.content?.[0]?.text?.trim() || "";
}
