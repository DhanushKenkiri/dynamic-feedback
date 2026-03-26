import type { AIConfig } from "../types";

export async function askGroq(config: AIConfig, prompt: string): Promise<string> {
  const endpoint = config.endpoint ?? "https://api.groq.com/openai/v1/chat/completions";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model ?? "llama-3.3-70b-versatile",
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
    throw new Error(`Groq error ${res.status}`);
  }
  const json = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return json.choices?.[0]?.message?.content?.trim() || "";
}
