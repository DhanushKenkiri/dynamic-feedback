import type { AIConfig } from "../types";

export async function askGemini(config: AIConfig, prompt: string): Promise<string> {
  const model = config.model ?? "gemini-1.5-flash";
  const endpoint =
    config.endpoint ??
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${config.apiKey}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      generationConfig: {
        temperature: config.temperature ?? 0.2,
        maxOutputTokens: config.maxTokens ?? 180,
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      systemInstruction: config.systemPrompt
        ? {
            parts: [{ text: config.systemPrompt }],
          }
        : undefined,
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini error ${res.status}`);
  }

  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return json.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
}
