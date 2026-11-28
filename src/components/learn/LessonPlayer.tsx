
"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import AvatarFigure from "../Avatar/AvatarFigure";
import TutorChat from "./TutorChat";
import { segmentDuration } from "@/lib/lesson";
import type { Lesson } from "@/lib/curriculum";

export default function LessonPlayer({ topic }: { topic: Lesson }) {
  const { segments } = topic;
  const last = segments.length - 1;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);

  const activeRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!playing || last < 0) return;

    const ms = segmentDuration(segments[index].text) * (slow ? 2 : 1);

    const timer = setTimeout(() => {
      if (index >= last) {
        setPlaying(false);
      } else {
        setIndex((current) => current + 1);
      }
    }, ms);

    return () => clearTimeout(timer);
  }, [playing, index, slow, segments, last]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [index]);

  const togglePlay = () => {
    if (!playing && index === last) {
      setIndex(0);
    }

    setPlaying((current) => !current);
  };

  const replay = () => {
    setIndex(0);
    setPlaying(true);
  };

  const jump = (i: number) => {
    setIndex(i);
    setPlaying(true);
  };

  const btn =
    "flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40";

  if (!segments.length) {
    return (
      <div className="rounded-3xl border border-teal-100 bg-teal-50 p-8 text-center text-slate-600">
        No lesson content is available yet.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        {/* Avatar window */}
        <div className="overflow-hidden rounded-[2rem] border border-teal-100/80 bg-gradient-to-b from-teal-200 via-teal-50 to-white shadow-[0_20px_60px_rgba(15,118,110,0.16)]">
          <div className="relative aspect-video">
            <AvatarFigure
              signing={playing}
              className="h-full w-full"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/80 to-transparent px-4 pb-4 pt-12">
              <p
                aria-live="polite"
                className="text-center text-xl font-extrabold text-slate-900 sm:text-2xl"
              >
                {segments[index].text}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-teal-100 bg-white px-4 py-4">
            <button
              className={btn}
              onClick={() => {
                setPlaying(false);
                setIndex((current) => Math.max(0, current - 1));
              }}
              disabled={index === 0}
              aria-label="Previous line"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-700/20 transition hover:scale-105 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200 focus-visible:ring-offset-2"
            >
              {playing ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </button>

            <button
              className={btn}
              onClick={() => {
                setPlaying(false);
                setIndex((current) => Math.min(last, current + 1));
              }}
              disabled={index === last}
              aria-label="Next line"
            >
              <SkipForward className="h-5 w-5" />
            </button>

            <button
              className={btn}
              onClick={replay}
              aria-label="Replay from the start"
            >
              <RotateCcw className="h-5 w-5" />
            </button>

            <button
              onClick={() => setSlow((current) => !current)}
              aria-pressed={slow}
              className={`rounded-full px-4 py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
                slow
                  ? "bg-teal-700 text-white"
                  : "bg-teal-50 text-teal-700 hover:bg-teal-100"
              }`}
            >
              Slow {slow ? "on" : "off"}
            </button>
          </div>
        </div>

        {/* Q&A */}
        <TutorChat
          topicTitle={topic.title}
          lessonText={segments.map((segment) => segment.text).join(" ")}
          quiz={topic.quiz}
        />
      </div>

      {/* Text sidebar */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-teal-100 bg-white p-4 shadow-[0_4px_20px_rgba(15,118,110,0.05)]">
          <div className="flex items-center justify-between px-2 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Lesson text
            </h2>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
              {index + 1} / {segments.length}
            </span>
          </div>

          <ol className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {segments.map((segment, i) => {
              const active = i === index;

              return (
                <li
                  key={segment.id}
                  ref={active ? activeRef : undefined}
                >
                  <button
                    onClick={() => jump(i)}
                    aria-current={active ? "true" : undefined}
                    className={`w-full rounded-2xl px-4 py-3 text-left text-base font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
                      active
                        ? "bg-teal-700 text-white shadow-md shadow-teal-700/15"
                        : "bg-teal-50 text-slate-700 hover:bg-teal-100"
                    }`}
                  >
                    {segment.text}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>
    </div>
  );
}
