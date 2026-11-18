"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { askTutor } from "@/lib/tutor";
import type { Quiz } from "@/lib/types";

type Msg = {
  role: "student" | "tutor";
  text: string;
  verdict?: "correct" | "retry";
};

export default function TutorChat({
  topicTitle,
  lessonText,
  quiz,
}: {
  topicTitle: string;
  lessonText: string;
  quiz?: Quiz;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "tutor",
      text: quiz
        ? `Question time! ${quiz.question}`
        : "Ask me anything about this lesson.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [solved, setSolved] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "student", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await askTutor({
        topicTitle,
        lessonText,
        quiz: solved ? undefined : quiz,
        message: text,
      });
      if (res.kind === "grade" && res.correct) setSolved(true);
      setMessages((m) => [
        ...m,
        {
          role: "tutor",
          text: res.reply,
          verdict:
            res.kind === "grade" ? (res.correct ? "correct" : "retry") : undefined,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "tutor", text: "Oops. I could not answer. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="Ask the tutor"
      className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-violet-100"
    >
      <h2 className="text-xl font-extrabold text-slate-900">Ask the tutor</h2>

      <div ref={listRef} className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "student" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-base font-semibold ${
                m.role === "student"
                  ? "bg-violet-600 text-white"
                  : "bg-violet-50 text-slate-800"
              }`}
            >
              {m.verdict && (
                <span
                  className={`mb-1 inline-block rounded-full px-3 py-0.5 text-xs font-extrabold ${
                    m.verdict === "correct"
                      ? "bg-emerald-500 text-white"
                      : "bg-amber-400 text-amber-950"
                  }`}
                >
                  {m.verdict === "correct" ? "Correct!" : "Try again"}
                </span>
              )}
              <p>{m.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-violet-50 px-4 py-3 text-base font-semibold text-slate-500">
              Thinking…
            </div>
          </div>
        )}
      </div>

      <form onSubmit={send} className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your answer or your question"
          aria-label="Type your answer or your question"
          className="min-w-0 flex-1 rounded-2xl border-2 border-violet-100 bg-white px-4 py-3 text-base text-slate-500 font-semibold outline-none transition focus:border-violet-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send"
          className="flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          <Send className="h-5 w-5" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </section>
  );
}