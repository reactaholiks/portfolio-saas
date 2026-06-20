"use server";

import { chat, type ChatMessage } from "@/lib/nvidia";
import { getChatContext } from "@/lib/chatContext";

const PERSONA =
  "You are the friendly assistant on this website. Answer questions using ONLY " +
  "the site content below. Keep answers concise, warm, and helpful. If a " +
  "question isn't covered by the content, say you're not sure and point them to " +
  "the Contact page — never invent details.";

// --- Secret "knock" gates -------------------------------------------------
// Typing a matching code in the chat reveals a link instead of calling the LLM.
// • Add more codes to a gate: comma-separate them in the env var (e.g. "1111,9999").
// • Add a whole new destination: add another { ... } entry below.
// NOTE: codes only HIDE links — the real protection is the target's own login.
type Gate = { codes: string[]; label: string; href: string; reply: string };

function parseCodes(value?: string): string[] {
  return (value ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
}

const GATES: Gate[] = [
  {
    codes: parseCodes(process.env.STUDIO_ACCESS_CODE),
    label: "Open Studio",
    href: "/studio",
    reply:
      "Access code accepted. Here's the Studio — you'll still need to sign in with your Sanity account.",
  },
  // Add another destination like this:
  // {
  //   codes: parseCodes(process.env.ADMIN_ACCESS_CODE),
  //   label: "Open Admin",
  //   href: "/admin",
  //   reply: "Access code accepted. Here's the Admin area.",
  // },
];

export async function sendChatMessage(
  history: ChatMessage[],
): Promise<{
  ok: boolean;
  reply: string;
  link?: { href: string; label: string };
}> {
  // If the latest user message matches any gate's code, reveal its link.
  const lastUser = [...history]
    .reverse()
    .find((m) => m.role === "user")
    ?.content.trim();

  const gate = GATES.find((g) => lastUser && g.codes.includes(lastUser));
  if (gate) {
    return {
      ok: true,
      reply: gate.reply,
      link: { href: gate.href, label: gate.label },
    };
  }

  try {
    // Built per-request from ALL Sanity content, so the bot always reflects
    // the latest site — no separate portfolio doc to keep in sync.
    const context = await getChatContext();
    const systemPrompt: ChatMessage = {
      role: "system",
      content:
        PERSONA +
        "\n\n=== SITE CONTENT ===\n" +
        (context || "(No content published yet.)"),
    };

    const reply = await chat([systemPrompt, ...history]);
    return {
      ok: true,
      reply:
        reply.trim() || "Sorry, I didn't catch that — could you rephrase?",
    };
  } catch (error) {
    console.error("Chat request failed:", error);
    return {
      ok: false,
      reply:
        "I'm having trouble connecting right now. Please try again in a moment, or head to the Contact page.",
    };
  }
}
