"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const WELCOME = "Welcome to Uyono. Pick a subject and learn in sign language.".split(" ");
const SKIN = "#8d5524";

export default function AvatarStage() {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(-1);

  const start = () => {
    setActive(0);
    setPlaying(true);
  };

  // autoplay the welcome once
  useEffect(() => {
    const t = setTimeout(() => {
      setActive(0);
      setPlaying(true);
    }, 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (active >= WELCOME.length - 1) {
      const t = setTimeout(() => setPlaying(false), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setActive((a) => a + 1), 450);
    return () => clearTimeout(t);
  }, [playing, active]);

  return (
    <div className="w-full max-w-md">
      <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem]  bg-gradient-to-b from-violet-200 via-violet-100 to-white shadow-[0_20px_60px_rgba(139,92,246,0.28)]">
        <svg
          viewBox="0 0 320 340"
          className="h-full w-full"
          role="img"
          aria-label="Uyono avatar signing a welcome message"
        >
          {/* body */}
          <ellipse cx="160" cy="335" rx="135" ry="95" fill="#7c3aed" />
          {/* neck */}
          <rect x="138" y="190" width="44" height="46" rx="16" fill={SKIN} />
          {/* head */}
          <circle cx="160" cy="140" r="62" fill={SKIN} />
          {/* hair */}
          <path d="M98 135a62 62 0 0 1 124 0q-28-34-62-34t-62 34z" fill="#1f1147" />
          {/* eyes */}
          <circle cx="138" cy="148" r="6" fill="#1e1b4b" />
          <circle cx="182" cy="148" r="6" fill="#1e1b4b" />
          {/* smile */}
          <path d="M140 172q20 18 40 0" stroke="#1e1b4b" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* hands */}
          <g
            className={`[transform-box:fill-box] origin-center ${
              playing ? "animate-[sign-left_1.1s_ease-in-out_infinite] motion-reduce:animate-none" : ""
            }`}
          >
            <circle cx="78" cy="268" r="30" fill={SKIN} />
          </g>
          <g
            className={`[transform-box:fill-box] origin-center ${
              playing ? "animate-[sign-right_1.1s_ease-in-out_infinite] motion-reduce:animate-none" : ""
            }`}
          >
            <circle cx="242" cy="268" r="30" fill={SKIN} />
          </g>
        </svg>

        <button
          onClick={start}
          aria-label={playing ? "Replay welcome" : "Play welcome"}
          className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg transition hover:scale-105 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        >
          {playing ? <RotateCcw className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>

      {/* captions */}
      <p
        aria-live="off"
        className="mt-4 rounded-2xl bg-white px-5 py-3 text-center text-lg font-bold leading-snug shadow-sm ring-1 ring-violet-100"
      >
        {WELCOME.map((word, i) => (
          <span
            key={i}
            className={`mr-1.5 inline-block rounded-md px-1 transition-colors duration-200 ${
              i === active && playing ? "bg-violet-600 text-white" : "text-slate-700"
            }`}
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}