
"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import AvatarFigure from "../Avatar/AvatarFigure";

const WELCOME =
  "Welcome to Uyono. Pick a subject and learn in sign language.".split(" ");

export default function AvatarStage() {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(-1);

  const start = () => {
    setActive(0);
    setPlaying(true);
  };

  // Autoplay the welcome message once.
  useEffect(() => {
    const timer = setTimeout(() => {
      setActive(0);
      setPlaying(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Progress through the welcome caption.
  useEffect(() => {
    if (!playing) return;

    if (active >= WELCOME.length - 1) {
      const timer = setTimeout(() => setPlaying(false), 700);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setActive((current) => current + 1);
    }, 450);

    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <div className="w-full max-w-md">
      {/* Avatar display */}
      <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border border-teal-100/80 bg-gradient-to-b from-teal-200 via-teal-50 to-white shadow-[0_20px_60px_rgba(15,118,110,0.18)]">
        <AvatarFigure
          signing={playing}
          className="h-full w-full"
        />

        {/* Replay button */}
        <button
          onClick={start}
          aria-label="Replay welcome message"
          className="absolute bottom-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-900/20 transition duration-300 hover:scale-105 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {playing ? (
            <RotateCcw className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Captions */}
      <p
        aria-live="off"
        className="mt-4 rounded-2xl border border-teal-100 bg-white px-5 py-4 text-center text-lg font-bold leading-snug shadow-[0_4px_20px_rgba(15,118,110,0.06)]"
      >
        {WELCOME.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className={`mr-1.5 inline-block rounded-md px-1 transition-colors duration-200 ${
              i === active && playing
                ? "bg-teal-700 text-white"
                : "text-slate-700"
            }`}
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}
