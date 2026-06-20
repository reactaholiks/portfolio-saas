"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContact,
  initialContactState,
  type ContactFormState,
} from "@/app/contact/actions";

const fieldBase =
  "w-full rounded-xl border bg-surface px-4 py-3 text-sm text-bone placeholder:text-muted/60 outline-none transition-colors focus:border-bronze";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs text-bronze">{message}</p>;
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState<
    ContactFormState,
    FormData
  >(submitContact, initialContactState);

  const formRef = useRef<HTMLFormElement>(null);

  // Clear the form once a submission succeeds.
  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form ref={formRef} action={formAction} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-bone">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className={`${fieldBase} ${
              state.fieldErrors?.name ? "border-bronze" : "border-line"
            }`}
          />
          <FieldError message={state.fieldErrors?.name} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-bone">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            className={`${fieldBase} ${
              state.fieldErrors?.email ? "border-bronze" : "border-line"
            }`}
          />
          <FieldError message={state.fieldErrors?.email} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm text-bone">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="What's this about?"
          className={`${fieldBase} ${
            state.fieldErrors?.subject ? "border-bronze" : "border-line"
          }`}
        />
        <FieldError message={state.fieldErrors?.subject} />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-bone">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your project…"
          className={`${fieldBase} resize-none ${
            state.fieldErrors?.message ? "border-bronze" : "border-line"
          }`}
        />
        <FieldError message={state.fieldErrors?.message} />
      </div>

      {/* Honeypot: hidden from users, catches bots. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-bronze px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
          {!pending && <span aria-hidden>→</span>}
        </button>

        {state.message && (
          <p
            role="status"
            className={`text-sm ${state.ok ? "text-bone" : "text-bronze"}`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
