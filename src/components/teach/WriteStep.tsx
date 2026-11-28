
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Mic,
  Square,
  Sparkles,
  Undo2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import SymbolPalette from "./SymbolPalette";
import { useSpeech } from "@/lib/speech";
import { simplifyWithSource } from "@/lib/simplify";
import type { SubjectKey } from "@/lib/types";

type Props = {
  subjectKey: SubjectKey;
  subjectTitle: string;
  lessonTitle: string;
  setLessonTitle: (value: string) => void;
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  question: string;
  setQuestion: (v: string) => void;
  answer: string;
  setAnswer: (v: string) => void;
  onBack: () => void;
  onNext: () => void;
};

const MAX = 1200;

export default function WriteStep({
  subjectKey,
  subjectTitle,
  text,
  setText,
  lessonTitle,
  setLessonTitle,
  question,
  setQuestion,
  answer,
  setAnswer,
  onBack,
  onNext,
}: Props) {
  const [mode, setMode] = useState<"text" | "speech">("text");
  const [tidying, setTidying] = useState(false);
  const [tidySource, setTidySource] = useState<string | null>(null);
  const [tidyError, setTidyError] = useState<string | null>(null);
  const [undoText, setUndoText] = useState<string | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const speech = useSpeech((chunk) =>
    setText((prev) => (prev.trim() ? prev.trimEnd() + " " : "") + chunk)
  );

  // Stop the microphone when the teacher switches to typing.
  useEffect(() => {
    if (mode === "text" && speech.listening) speech.stop();
  }, [mode, speech]);

  const insertSymbol = (s: string) => {
    const el = areaRef.current;

    if (!el) {
      setText((t) => t + s);
      return;
    }

    const start = el.selectionStart;
    const end = el.selectionEnd;

    setText(text.slice(0, start) + s + text.slice(end));

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + s.length, start + s.length);
    });
  };

  const tidy = async () => {
    setTidying(true);
    setTidyError(null);

    try {
      const result = await simplifyWithSource(text, subjectTitle);
      setUndoText(text);
      setText(result.text);
      setTidySource(result.source ? String(result.source) : null)
    } catch {
      setTidyError("Could not tidy the text. Please try again.");
    } finally {
      setTidying(false);
    }
  };

  const undo = () => {
    if (undoText !== null) setText(undoText);
    setUndoText(null);
  };

  const qaIncomplete = Boolean(question.trim()) !== Boolean(answer.trim());
  const canContinue = lessonTitle.trim().length >= 3 && text.trim().length >= 10 && !qaIncomplete;

  const modeBtn = (active: boolean) =>
    `flex items-center gap-2 rounded-2xl px-5 py-3 font-bold transition ${
      active
        ? "bg-teal-700 text-white shadow-md shadow-teal-100"
        : "bg-teal-50 text-teal-800 hover:bg-teal-100"
    }`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          aria-pressed={mode === "text"}
          onClick={() => setMode("text")}
          className={modeBtn(mode === "text")}
        >
          <Keyboard className="h-5 w-5" />
          Type
        </button>

        <button
          type="button"
          aria-pressed={mode === "speech"}
          onClick={() => setMode("speech")}
          className={modeBtn(mode === "speech")}
        >
          <Mic className="h-5 w-5" />
          Speak
        </button>
      </div>

      <div
        className={
          mode === "speech" ? "grid gap-5 md:grid-cols-[240px_1fr]" : ""
        }
      >
        {mode === "speech" && (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-teal-100 bg-teal-50/70 p-5 text-center">
            {speech.supported ? (
              <>
                <button
                  type="button"
                  onClick={speech.listening ? speech.stop : speech.start}
                  aria-label={
                    speech.listening ? "Stop recording" : "Start recording"
                  }
                  className={`flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                    speech.listening
                      ? "animate-pulse bg-rose-500"
                      : "bg-teal-700 hover:bg-teal-800"
                  }`}
                >
                  {speech.listening ? (
                    <Square className="h-9 w-9" />
                  ) : (
                    <Mic className="h-10 w-10" />
                  )}
                </button>

                <p className="font-bold text-slate-700">
                  {speech.listening
                    ? "Listening… tap to stop"
                    : "Tap and start speaking"}
                </p>

                <p className="text-sm text-slate-500">
                  Your words appear in the box. You can edit them before you
                  continue.
                </p>

                {speech.error && (
                  <p role="alert" className="text-sm font-semibold text-rose-600">
                    {speech.error}
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm font-semibold text-slate-600">
                Speech needs Chrome or Edge. Please type your lesson instead.
              </p>
            )}
          </div>
        )}
        
        <div>
  <label
    htmlFor="lesson-title"
    className="mb-2 block text-lg font-extrabold text-slate-900"
  >
    Lesson title
  </label>

  <input
    id="lesson-title"
    value={lessonTitle}
    onChange={(e) => setLessonTitle(e.target.value)}
    maxLength={80}
    placeholder="e.g. How Rain Forms"
    className="w-full rounded-2xl border-2 border-teal-100 px-4 py-3 text-lg font-semibold text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
  />
</div>

        <div>
          <label
            htmlFor="lesson-text"
            className="mb-2 block text-lg font-extrabold text-slate-900"
          >
            {mode === "speech" ? "What you said" : "Your lesson"}
          </label>

          <textarea
            id="lesson-text"
            ref={areaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX}
            rows={8}
            placeholder="Write short sentences. One idea in each."
            className="w-full resize-y rounded-2xl border-2 border-teal-100 bg-white p-4 text-lg font-semibold text-slate-600 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
          />

          {speech.interim && (
            <p className="mt-1 text-sm italic text-slate-400">
              {speech.interim}
            </p>
          )}

          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>Tip: short sentences are easier to sign.</span>
            <span>
              {text.length}/{MAX}
            </span>
          </div>
        </div>
      </div>

      <SymbolPalette subject={subjectKey} onInsert={insertSymbol} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={tidy}
          disabled={tidying || text.trim().length < 10}
          className="flex items-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 font-bold text-white shadow-md shadow-teal-100 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkles className="h-5 w-5" />
          {tidying ? "Tidying…" : "Tidy for young learners"}
        </button>
        {tidySource && (
          <span className="text-sm font-semibold text-teal-700">
            {tidySource.toLowerCase().includes("device")
             ? "Tidied on your device"
             : "Tidied in the cloud"
            }
          </span>
        )}

        {undoText !== null && (
          <button
            type="button"
            onClick={undo}
            className="flex items-center gap-2 rounded-2xl bg-teal-50 px-4 py-3 font-bold text-teal-800 transition hover:bg-teal-100"
          >
            <Undo2 className="h-5 w-5" />
            Undo
          </button>
        )}

        {tidyError && (
          <p role="alert" className="text-sm font-semibold text-rose-600">
            {tidyError}
          </p>
        )}
      </div>

      <fieldset className="space-y-3 rounded-3xl border border-teal-100 bg-white p-5">
        <legend className="px-2 text-lg font-extrabold text-slate-900">
          Add a question{" "}
          <span className="text-sm font-semibold text-slate-500">
            (optional)
          </span>
        </legend>

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Question for the learners"
          aria-label="Question for the learners"
          className="w-full rounded-2xl border-2 border-teal-100 px-4 py-3 text-base font-semibold text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
        />

        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="The correct answer"
          aria-label="The correct answer"
          className="w-full rounded-2xl border-2 border-teal-100 px-4 py-3 text-base font-semibold text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
        />

        {qaIncomplete && (
          <p className="text-sm font-semibold text-amber-700">
            Add both the question and the answer, or leave both empty.
          </p>
        )}
      </fieldset>

      <div className="flex justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-2xl px-5 py-3 font-bold text-teal-800 transition hover:bg-teal-50"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!canContinue}
          className="flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Review
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
