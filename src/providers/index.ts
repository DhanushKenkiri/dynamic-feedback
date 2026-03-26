import type { AIConfig } from "../types";
import { askAnthropic } from "./anthropic";
import { askGemini } from "./gemini";
import { askGroq } from "./groq";
import { askOpenAI } from "./openai";

export async function askAI(config: AIConfig, prompt: string): Promise<string> {
  if (config.provider === "openai" || config.provider === "openai-compatible") {
    return askOpenAI(config, prompt);
  }
  if (config.provider === "anthropic") {
    return askAnthropic(config, prompt);
  }
  if (config.provider === "gemini") {
    return askGemini(config, prompt);
  }
  if (config.provider === "groq") {
    return askGroq(config, prompt);
  }
  return "";
}
