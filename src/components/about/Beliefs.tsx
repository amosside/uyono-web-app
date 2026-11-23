
"use client";

import { Hand } from "lucide-react";
import Reveal from "./Reveal";
import { principles } from "./AboutData";

export default function Beliefs() {
  const [lead, ...rest] = principles;
  const LeadIcon = lead.icon || Hand;

  return (
    <section className="mx-auto max-w-6xl overflow-x-clip px-6 py-8">
      <style>{`
        @keyframes uy-wave {
          0%, 60%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
        }
        .uy-wave { transform-origin: 70% 80%; animation: uy-wave 2.8s ease-in-out 1s infinite; }
        @media (prefers-reduced-motion: reduce) { .uy-wave { animation: none; } }
      `}</style>

      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        What we believe
      </h2>

      <div className="mt-6 grid gap-5 lg:grid-cols-5">
        <Reveal from="left" className="lg:col-span-3">
          <article className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-700 to-teal-600 p-8 text-white shadow-xl shadow-teal-100 sm:p-12">
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-white/10" />

            <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
              <LeadIcon
                className="uy-wave h-9 w-9"
                aria-hidden="true"
              />
            </span>

            <h3 className="relative mt-8 max-w-md text-4xl font-extrabold leading-[1.1] sm:text-5xl">
              {lead.title}
            </h3>

            <p className="relative mt-5 max-w-md text-lg leading-relaxed text-teal-50">
              {lead.text}
            </p>
          </article>
        </Reveal>

        <div className="grid gap-5 lg:col-span-2 lg:grid-rows-2">
          {rest.map(({ icon: Icon, title, text, tint }, i) => (
            <Reveal
              key={title}
              from="right"
              delay={150 + i * 180}
              className="h-full"
            >
              <article className="flex h-full items-start gap-4 rounded-3xl border border-teal-100 bg-white p-6 shadow-[0_6px_24px_rgba(15,118,110,0.04)] transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(15,118,110,0.09)]">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tint}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {title}
                  </h3>

                  <p className="mt-1 text-slate-600">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
