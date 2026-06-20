import OpenAI from "openai";

// NVIDIA exposes an OpenAI-COMPATIBLE API, so we use the OpenAI SDK and just
// point baseURL at NVIDIA. The key lives in .env.local — never hardcoded.
const nvidia = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

export type ChatRole = "system" | "user" | "assistant";
export type ChatMessage = { role: ChatRole; content: string };

// Model is overridable via NVIDIA_MODEL in .env.local.
const MODEL = process.env.NVIDIA_MODEL ?? "meta/llama-3.1-8b-instruct";

// Single round-trip chat completion (non-streaming) — returns the reply text.
export async function chat(messages: ChatMessage[]): Promise<string> {
  const completion = await nvidia.chat.completions.create({
    model: MODEL,
    messages,
    temperature: 0.7,
    top_p: 0.95,
    max_tokens: 1024,
  });

  return completion.choices[0]?.message?.content ?? "";
}
