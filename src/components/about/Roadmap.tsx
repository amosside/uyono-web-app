
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Compass } from "lucide-react";
import Reveal from "./Reveal";
import { useInView } from "./Hooks";
import { roadmap, CURRENT_STEP } from "./AboutData";

export default function Roadmap() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inViewRef, seen] = useInView<HTMLElement>(0.25);
  const [box, setBox] = useState({ w: 0, h: 0, wide: false });
  const n = roadmap.length;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const measure = () =>
      setBox({
        w: el.clientWidth,
        h: el.clientHeight,
        wide: window.innerWidth >= 768,
      });

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const { w, h, wide } = box;

  const pts = roadmap.map((_, i) => ({
    x: wide
      ? (i % 2 === 0 ? 0.3 : 0.7) * w
      : (i % 2 === 0 ? 0.1 : 0.2) * w,
    y: ((i + 0.5) / n) * h,
  }));

 
  const all = [
    { x: pts[0].x, y: 0 },
    ...pts,
    { x: pts[n - 1].x, y: h },
  ];

  const d = all.reduce<string>((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;

    const prev = all[i - 1];
    const mid = (prev.y + pt.y) / 2;

    return `${acc} C ${prev.x} ${mid}, ${pt.x} ${mid}, ${pt.x} ${pt.y}`;
  }, "");

  const travelled = h ? pts[CURRENT_STEP].y / h : 0;

  return (
    <section
      ref={inViewRef}
      className="mx-auto max-w-6xl overflow-x-clip px-6 pb-14"
    >
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        Where we are
      </h2>

      <div
        ref={wrapRef}
        className="relative mt-8 grid auto-rows-[16rem] overflow-hidden rounded-[2rem] border border-teal-100 bg-teal-50/60 [background-image:radial-gradient(circle,#99f6e4_1px,transparent_1px)] [background-size:22px_22px]"
      >
        <Compass
          className="absolute right-5 top-5 h-10 w-10 text-teal-300"
          aria-hidden="true"
        />

        {w > 0 && (
          <svg
            className="pointer-events-none absolute inset-0"
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            aria-hidden="true"
          >
            <path
              d={d}
              fill="none"
              stroke="#5eead4"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="2 12"
            />

            <path
              d={d}
              pathLength="1"
              fill="none"
              stroke="#0f766e"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={seen ? 1 - travelled : 1}
              style={{ transition: "stroke-dashoffset 2.2s ease-in-out" }}
            />
          </svg>
        )}

        {w > 0 &&
          roadmap.map(({ icon: Icon, label, tint }, i) => {
            const done = i < CURRENT_STEP;
            const here = i === CURRENT_STEP;

            return (
              <div
                key={label}
                className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  seen ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
                style={{
                  left: pts[i].x,
                  top: pts[i].y,
                  transitionDelay: `${300 + i * 500}ms`,
                }}
              >
                {here && (
                  <div className="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 animate-bounce motion-reduce:animate-none">
                    <span className="block whitespace-nowrap rounded-full bg-teal-800 px-3 py-1 text-xs font-bold text-white">
                      We are here
                    </span>

                    <span className="mx-auto -mt-1 block h-2 w-2 rotate-45 bg-teal-800" />
                  </div>
                )}

                {here && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-teal-400/60 motion-reduce:animate-none" />
                )}

                <span
                  className={`relative flex items-center justify-center rounded-full text-white shadow-lg ${
                    here
                      ? `h-16 w-16 ring-4 ring-white ${tint}`
                      : done
                        ? `h-12 w-12 ${tint}`
                        : "h-12 w-12 border-2 border-dashed border-teal-300 bg-white text-teal-400"
                  }`}
                >
                  {done ? (
                    <Check className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Icon
                      className={here ? "h-7 w-7" : "h-5 w-5"}
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>
            );
          })}

        {roadmap.map(({ label, text, tint }, i) => (
          <div
            key={label}
            className={`relative flex items-center pl-24 pr-4 md:px-8 ${
              i % 2 === 0 ? "md:justify-end" : "md:justify-start"
            }`}
          >
            <Reveal
              from={
                wide
                  ? i % 2 === 0
                    ? "right"
                    : "left"
                  : "right"
              }
              delay={200 + i * 150}
              className="w-full md:w-[44%]"
            >
              <div className="rounded-3xl border border-teal-100 bg-white p-5 shadow-[0_6px_24px_rgba(15,118,110,0.05)]">
                <span
                  className={`inline-flex rounded-full px-4 py-4 text-sm font-extrabold text-white ${tint}`}
                >
                  {label}
                </span>

                <p className="mt-3 text-slate-700">{text}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
