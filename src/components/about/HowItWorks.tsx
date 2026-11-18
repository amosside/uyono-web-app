"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import { useScrollProgress } from "./Hooks";
import { steps } from "./AboutData";


export default function HowItWorks() {
  const trackRef = useRef(null);
  const p = useScrollProgress(trackRef);
  const total = steps.length;

  return (
    <section className="mt-8 overflow-x-clip bg-violet-50/70 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">How it works</h2>

        <div ref={trackRef} className="relative mt-14">
          <div className="absolute bottom-0 left-5 top-0 w-1 -translate-x-1/2 rounded-full bg-violet-200 md:left-1/2" />
          <div
            className="absolute left-5 top-0 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500 md:left-1/2"
            style={{ height: `${p * 100}%` }}
          />
          <div
            className="absolute left-5 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500 ring-8 ring-fuchsia-300/40 md:left-1/2"
            style={{ top: `${p * 100}%` }}
          />

          <ol className="relative space-y-16">
            {steps.map((s, i) => {
              const active = p >= (i + 0.3) / total;
              const onRight = i % 2 === 0;
              return (
                <li key={s.n} className="relative pl-16 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
                  <span
                    className={`absolute left-5 top-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full text-lg font-extrabold transition-all duration-500 md:left-1/2 ${
                      active
                        ? "scale-110 bg-violet-600 text-white shadow-lg shadow-violet-300"
                        : "bg-white text-violet-400 ring-2 ring-violet-200"
                    }`}
                  >
                    {s.n}
                  </span>
                  <Reveal
                    from={onRight ? "right" : "left"}
                    className={onRight ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}
                  >
                    <div
                      className={`rounded-3xl bg-white p-6 shadow-sm transition-all duration-500 ${
                        active ? "ring-2 ring-violet-400" : "ring-1 ring-violet-100"
                      }`}
                    >
                      <h3 className="text-xl font-extrabold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-slate-600">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}