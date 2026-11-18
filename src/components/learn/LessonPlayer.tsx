"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import AvatarFigure from "../Avatar/AvatarFigure";
import TutorChat from "./TutorChat";
import { segmentDuration } from "@/lib/lesson";
import type { Topic } from "@/lib/types";

export default function LessonPlayer({ topic }: { topic: Topic }) {
  const { segments } = topic;
  const last = segments.length - 1;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const activeRef = useRef<HTMLLIElement>(null);

  
  useEffect(() => {
    if (!playing) return;
    const ms = segmentDuration(segments[index].text) * (slow ? 2 : 1);
    const t = setTimeout(() => {
      if (index >= last) setPlaying(false);
      else setIndex((i) => i + 1);
    }, ms);
    return () => clearTimeout(t);
  }, [playing, index, slow, segments, last]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [index]);

  const togglePlay = () => {
    if (!playing && index === last) setIndex(0);
    setPlaying((p) => !p);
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
    "flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-700 transition hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-violet-600 disabled:opacity-40";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        {/* Avatar window */}
        <div className="overflow-hidden rounded-[2rem]  bg-gradient-to-b from-violet-200 via-violet-100 to-white shadow-[0_20px_60px_rgba(139,92,246,0.25)]">
          <div className="relative aspect-video">
            <AvatarFigure signing={playing} className="mx-auto h-full w-auto" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/80 to-transparent px-4 pb-4 pt-12">
              <p className="text-center text-xl font-extrabold text-slate-900 sm:text-2xl">
                {segments[index].text}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 bg-white px-4 py-4">
            <button className={btn} onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} aria-label="Previous line">
              <SkipBack className="h-5 w-5" />
            </button>
            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg transition hover:scale-105 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
            >
              {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </button>
            <button className={btn} onClick={() => setIndex((i) => Math.min(last, i + 1))} disabled={index === last} aria-label="Next line">
              <SkipForward className="h-5 w-5" />
            </button>
            <button className={btn} onClick={replay} aria-label="Replay from the start">
              <RotateCcw className="h-5 w-5" />
            </button>
            <button
              onClick={() => setSlow((s) => !s)}
              aria-pressed={slow}
              className={`rounded-full px-4 py-3 text-sm font-bold transition ${
                slow ? "bg-emerald-500 text-white" : "bg-violet-100 text-violet-700 hover:bg-violet-200"
              }`}
            >
              Slow {slow ? "on" : "off"}
            </button>
          </div>
        </div>

        {/* Q&A */}
        <TutorChat
          topicTitle={topic.title}
          lessonText={segments.map((s) => s.text).join(" ")}
          quiz={topic.quiz}
        />
      </div>

      {/* Text sidebar */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl bg-white p-4 ring-1 ring-violet-100">
          <h2 className="px-2 pb-3 text-lg font-extrabold text-slate-900">Lesson text</h2>
          <ol className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {segments.map((s, i) => {
              const active = i === index;
              return (
                <li key={s.id} ref={active ? activeRef : undefined}>
                  <button
                    onClick={() => jump(i)}
                    aria-current={active ? "true" : undefined}
                    className={`w-full rounded-2xl px-4 py-3 text-left text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-violet-600 ${
                      active
                        ? "bg-violet-600 text-white shadow-md"
                        : "bg-violet-50 text-slate-700 hover:bg-violet-100"
                    }`}
                  >
                    {s.text}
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