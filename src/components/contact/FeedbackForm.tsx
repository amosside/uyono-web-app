
"use client";

import { useState } from "react";
import {
  MessageSquare,
  HelpCircle,
  Bug,
  Lightbulb,
  Send,
  PartyPopper,
} from "lucide-react";
import { submitFeedback, type FeedbackInput } from "@/lib/feedback";

const kinds = [
  { key: "feedback", label: "Feedback", icon: MessageSquare },
  { key: "question", label: "Question", icon: HelpCircle },
  { key: "problem", label: "Problem", icon: Bug },
  { key: "idea", label: "Idea", icon: Lightbulb },
] as const;

const MAX = 1000;

export default function FeedbackForm() {
  const [kind, setKind] = useState<FeedbackInput["kind"]>("feedback");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailBad =
    email.trim() !== "" && !/^\S+@\S+\.\S+$/.test(email.trim());

  const canSend = message.trim().length >= 5 && !emailBad && !sending;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    // A bot filled the hidden field: pretend it worked.
    if (trap) {
      setSent(true);
      return;
    }

    setSending(true);
    setError(null);

    try {
      await submitFeedback({
        kind,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      setSent(true);
    } catch {
      setError(
        "Could not send your message. Check your connection and try again."
      );
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setKind("feedback");
    setName("");
    setEmail("");
    setMessage("");
    setTrap("");
    setError(null);
    setSent(false);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-[2rem] border border-teal-100 bg-teal-50/70 px-6 py-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-200">
          <PartyPopper className="h-8 w-8" aria-hidden="true" />
        </span>

        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          Thank you!
        </h2>

        <p className="mt-2 max-w-sm leading-relaxed text-slate-600">
          We read every message. It helps us make Uyono better.
        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-2xl bg-teal-700 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-2xl border-2 border-teal-100 bg-white px-4 py-3 text-base font-semibold text-slate-800 outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100";

  return (
    <form
      onSubmit={submit}
      noValidate
      className="space-y-5 rounded-[2rem] border border-teal-100 bg-white p-6 shadow-sm shadow-teal-900/5 sm:p-8"
    >
      <fieldset>
        <legend className="mb-3 text-lg font-extrabold text-slate-900">
          What is this about?
        </legend>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {kinds.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={kind === key}
              onClick={() => setKind(key)}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border py-4 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                kind === key
                  ? "border-teal-700 bg-teal-700 text-white shadow-md shadow-teal-200"
                  : "border-teal-100 bg-teal-50/70 text-teal-800 hover:border-teal-200 hover:bg-teal-100"
              }`}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="fb-message"
          className="mb-2 block text-lg font-extrabold text-slate-900"
        >
          Your message
        </label>

        <textarea
          id="fb-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={MAX}
          rows={6}
          placeholder="Tell us what you think. Short and simple is fine."
          className={`${field} resize-y`}
        />

        <p className="mt-1 text-right text-xs font-medium text-slate-500">
          {message.length}/{MAX}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fb-name"
            className="mb-2 block font-bold text-slate-800"
          >
            Name{" "}
            <span className="text-sm font-semibold text-slate-500">
              (optional)
            </span>
          </label>

          <input
            id="fb-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            className={field}
          />
        </div>

        <div>
          <label
            htmlFor="fb-email"
            className="mb-2 block font-bold text-slate-800"
          >
            Email{" "}
            <span className="text-sm font-semibold text-slate-500">
              (if you want a reply)
            </span>
          </label>

          <input
            id="fb-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={120}
            aria-invalid={emailBad}
            aria-describedby={emailBad ? "fb-email-error" : undefined}
            className={field}
          />

          {emailBad && (
            <p
              id="fb-email-error"
              className="mt-1 text-sm font-semibold text-rose-600"
            >
              Please check your email address.
            </p>
          )}
        </div>
      </div>

      {/* Honeypot: hidden from people, bots may fill it in. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 font-semibold text-rose-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!canSend}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        {sending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
