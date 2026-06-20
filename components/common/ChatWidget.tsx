"use client";

import { useEffect, useRef, useState } from "react";
import { sendChatMessage } from "@/app/actions/chat";

type Message = {
  role: "user" | "assistant";
  content: string;
  href?: string; // optional CTA link (e.g. revealed by an access code)
  linkLabel?: string; // button text for the link
  isGreeting?: boolean; // marks the canned opening message
};

const DEFAULT_GREETING = "Hey! Ask me anything about this site.";

// Chatbot logo (inline SVG so it inherits color + needs no asset file).
function BotIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V4.5" />
      <circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="9.2" cy="13" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="13" r="1.1" fill="currentColor" stroke="none" />
      <path d="M9.5 16.5h5" />
    </svg>
  );
}

function TypingDot({ delay = "0s" }: { delay?: string }) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full bg-muted"
      style={{ animationDelay: delay }}
    />
  );
}

export default function ChatWidget({ greeting }: { greeting?: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: greeting || DEFAULT_GREETING,
      isGreeting: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    // Skip the canned greeting; send only the real conversation.
    const history = next.filter((m) => !m.isGreeting);
    const { reply, link } = await sendChatMessage(history);

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: reply, href: link?.href, linkLabel: link?.label },
    ]);
    setLoading(false);
  }

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div className="chat-pop fixed inset-x-4 bottom-24 z-50 flex h-[70vh] max-h-[480px] flex-col overflow-hidden rounded-2xl border border-line bg-ink shadow-2xl shadow-black/50 sm:inset-x-auto sm:right-6 sm:h-[480px] sm:max-h-[70vh] sm:w-[360px]">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bronze/15 text-bronze">
              <BotIcon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-bone">
                Adrian&apos;s Assistant
              </p>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                Online
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-muted transition-colors hover:text-bone"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex max-w-[80%] flex-col rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-bronze text-ink"
                      : "bg-surface text-bone"
                  }`}
                >
                  <span className="whitespace-pre-wrap">{m.content}</span>
                  {m.href && (
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-bronze px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-bone"
                    >
                      {m.linkLabel ?? "Open"}
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl bg-surface px-4 py-3.5">
                  <TypingDot />
                  <TypingDot delay="0.15s" />
                  <TypingDot delay="0.3s" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 rounded-full border border-line bg-ink px-4 py-2.5 text-sm text-bone placeholder:text-muted/60 outline-none transition-colors focus:border-bronze"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-bronze text-ink transition-colors hover:bg-bone disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating toggle button — bottom-right on every page */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-ink shadow-lg shadow-black/40 transition-transform hover:scale-105"
      >
        {open ? (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <BotIcon className="h-7 w-7" />
        )}
      </button>
    </>
  );
}
