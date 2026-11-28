
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Plus,
  Pencil,
  Send,
  PartyPopper,
} from "lucide-react";
import { subjects as staticSubjects } from "@/lib/data";
import {getCurriculum} from "@/lib/curriculum";
import type { Subject } from "@/lib/types";
import { themes } from "@/lib/subject-theme";
import { splitIntoLines } from "@/lib/segments";
import { submitContribution } from "@/lib/contributions";
import WriteStep from "./WriteStep";
import { SubjectListSkeleton } from "../learn/Skeletons";

type Step = "where" | "write" | "review" | "done";

const steps: { key: Step; label: string }[] = [
  { key: "where", label: "Where" },
  { key: "write", label: "Write" },
  { key: "review", label: "Review" },
  { key: "done", label: "Done" },
];

const NEW = "__new";

export default function TeachFlow() {
  const [step, setStep] = useState<Step>("where");
  const [subjectSlug, setSubjectSlug] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [topicChoice, setTopicChoice] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [availableSubjects, setAvailableSubjects] = useState<Subject[]>(staticSubjects);
  const [loadingCurriculum, setLoadingCurriculum] = useState("");

  useEffect(() => {
    getCurriculum()
    .then(setAvailableSubjects)
    .catch((error: unknown) => {
      console.error("Could not load curriculum:", error);
    });
  }, []);

  const subject = availableSubjects.find((s) => s.slug === subjectSlug);
  const isNew = topicChoice === NEW;

  const topicTitle = isNew
    ? newTopic.trim()
    : subject?.topics.find((t) => t.slug === topicChoice)?.title ?? "";

  const lines = splitIntoLines(text);
  const stepIndex = steps.findIndex((s) => s.key === step);

  const reset = () => {
    setStep("where");
    setSubjectSlug("");
    setTopicChoice("");
    setNewTopic("");
    setText("");
    setQuestion("");
    setAnswer("");
    setError(null);
    setLessonTitle("");
  };

  const submit = async () => {
    if (!subject) return;

    setSubmitting(true);
    setError(null);

    try {
      await submitContribution({
        subjectSlug: subject.slug,
        subjectTitle: subject.title,
        topicSlug: isNew ? null : topicChoice,
        topicTitle,
        lessonTitle,
        isNewTopic: isNew,
        text: text.trim(),
        lines,
        question: question.trim(),
        answer: answer.trim(),
      });

      setStep("done");
    } catch (error: unknown) {
      console.error("Lesson submission failed:", error);

      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
      }
      setError(
        error instanceof Error
        ? `Could not save your lesson: ${error.message}`
        : "Could not save your lesson. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCurriculum) {
    return (
      <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6">
          <SubjectListSkeleton/>
      </main>
    )
  }

  return (
    <div>
      {/* Stepper */}
      <ol
        className="mb-8 flex items-center gap-2"
        aria-label="Progress"
      >
        {steps.map((s, i) => {
          const done = i < stepIndex;
          const current = i === stepIndex;

          return (
            <li
              key={s.key}
              className="flex flex-1 items-center gap-2"
              aria-current={current ? "step" : undefined}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition ${
                  done
                    ? "bg-teal-500 text-white"
                    : current
                      ? "bg-teal-700 text-white shadow-md shadow-teal-100"
                      : "bg-teal-50 text-teal-400"
                }`}
              >
                {done ? <Check className="h-5 w-5" /> : i + 1}
              </span>

              <span
                className={`hidden text-sm font-bold sm:inline ${
                  current ? "text-teal-800" : "text-slate-400"
                }`}
              >
                {s.label}
              </span>

              {i < steps.length - 1 && (
                <span
                  className={`h-0.5 flex-1 rounded ${
                    done ? "bg-teal-400" : "bg-teal-100"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Step 1: where */}
      {step === "where" && (
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Which subject?
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {availableSubjects.map((s) => {
                const { icon: Icon, tile } = themes[s.theme];
                const selected = s.slug === subjectSlug;

                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSubjectSlug(s.slug);
                      setTopicChoice("");
                      setNewTopic("");
                    }}
                    className={`flex flex-col items-center gap-2 rounded-3xl py-6 text-lg font-extrabold transition ${tile} ${
                      selected
                        ? "ring-2 ring-teal-600 ring-offset-2"
                        : "hover:-translate-y-1"
                    }`}
                  >
                    <Icon className="h-10 w-10" aria-hidden="true" />
                    {s.title}
                  </button>
                );
              })}
            </div>
          </div>

          {subject && (
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Which topic?
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {subject.topics.map((t) => (
                  <button
                    key={t.slug}
                    type="button"
                    aria-pressed={topicChoice === t.slug}
                    onClick={() => setTopicChoice(t.slug)}
                    className={`rounded-2xl px-5 py-3 font-bold transition ${
                      topicChoice === t.slug
                        ? "bg-teal-700 text-white shadow-md shadow-teal-100"
                        : "bg-teal-50 text-teal-800 hover:bg-teal-100"
                    }`}
                  >
                    {t.title}
                  </button>
                ))}

                <button
                  type="button"
                  aria-pressed={isNew}
                  onClick={() => setTopicChoice(NEW)}
                  className={`flex items-center gap-2 rounded-2xl border-2 border-dashed px-5 py-3 font-bold transition ${
                    isNew
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-teal-300 text-teal-800 hover:bg-teal-50"
                  }`}
                >
                  <Plus className="h-5 w-5" />
                  New topic
                </button>
              </div>

              {isNew && (
                <input
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  maxLength={60}
                  placeholder="Name of the new topic"
                  aria-label="Name of the new topic"
                  className="mt-4 w-full max-w-md rounded-2xl border-2 border-teal-100 px-4 py-3 text-base font-semibold text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400  "
                />
              )}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep("write")}
              disabled={!subject || !topicTitle}
              className="flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Continue
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: write */}
      {step === "write" && subject && (
        <WriteStep
          subjectKey={subject.theme}
          subjectTitle={subject.title}
          text={text}
          setText={setText}
          lessonTitle={lessonTitle}
          setLessonTitle={setLessonTitle}
          question={question}
          setQuestion={setQuestion}
          answer={answer}
          setAnswer={setAnswer}
          onBack={() => setStep("where")}
          onNext={() => setStep("review")}
        />
      )}

      {/* Step 3: review */}
      {step === "review" && subject && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
            <span
              className={`rounded-full px-4 py-1 ${
                themes[subject.theme].chip
              }`}
            >
              {subject.title}
            </span>

            <span className="rounded-full bg-teal-50 px-4 py-1 text-teal-800">
              {topicTitle}
              {isNew ? " (new topic)" : ""}
            </span>

            <span className="rounded-full bg-teal-50 px-4 py-1 text-teal-800">
              {lessonTitle}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              This is what learners will see, line by line
            </h2>

            <ol className="mt-4 space-y-2">
              {lines.map((l, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 px-4 py-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-extrabold text-white">
                    {i + 1}
                  </span>

                  <span className="text-lg font-semibold text-slate-800">
                    {l}
                  </span>
                </li>
              ))}
            </ol>

            {lines.length > 12 && (
              <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800">
                This is a long lesson ({lines.length} lines). Young learners
                do better with 3 to 10 lines. You could split it into two
                lessons.
              </p>
            )}
          </div>

          {question.trim() && (
            <div className="rounded-3xl border border-teal-100 bg-white p-5">
              <p className="font-extrabold text-slate-900">Question</p>
              <p className="mt-1 text-slate-700">{question}</p>

              <p className="mt-3 font-extrabold text-slate-900">Answer</p>
              <p className="mt-1 text-slate-700">{answer}</p>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-rose-50 px-4 py-3 font-semibold text-rose-700"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep("write")}
              className="flex items-center gap-2 rounded-2xl px-5 py-3 font-bold text-teal-800 transition hover:bg-teal-50"
            >
              <Pencil className="h-5 w-5" />
              Edit
            </button>

            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-5 w-5" />
              {submitting ? "Saving…" : "Confirm and submit"}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: done */}
      {step === "done" && (
        <div className="flex flex-col items-center rounded-[2rem] border border-teal-100 bg-teal-50/70 px-6 py-14 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-100">
            <PartyPopper className="h-10 w-10" />
          </span>

          <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
            Thank you!
          </h2>

          <p className="mt-2 max-w-md text-slate-600">
            Your lesson is saved and waiting to be turned into sign for the
            children.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 font-bold text-white transition hover:bg-teal-800"
            >
              <Plus className="h-5 w-5" />
              Add another lesson
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 rounded-2xl px-6 py-3 font-bold text-teal-800 transition hover:bg-white"
            >
              <ArrowLeft className="h-5 w-5" />
              Home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
