import type { AIConfig } from "../types";

export async function askOpenAI(config: AIConfig, prompt: string): Promise<string> {
  const res = await fetch(config.endpoint ?? "https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model ?? "gpt-4o-mini",
      temperature: config.temperature ?? 0.2,
      max_tokens: config.maxTokens ?? 180,
      messages: [
        {
          role: "system",
          content: config.systemPrompt ?? "You are a UX feedback assistant. Respond in plain concise text.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI error ${res.status}`);
  }
  const json = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return json.choices?.[0]?.message?.content?.trim() || "";
}
