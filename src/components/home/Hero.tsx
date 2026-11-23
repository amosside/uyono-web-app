
import Link from "next/link";
import { ArrowRight, Eye, Repeat, UserCheck } from "lucide-react";
import AvatarStage from "./AvatarStage";

const offers = [
  { icon: Eye, text: "Lessons signed in Nigerian Sign Language" },
  { icon: Repeat, text: "Watch again, any time, as slow as you like" },
  { icon: UserCheck, text: "Teachers add new lessons for you" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-teal-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-10 lg:grid-cols-2">
        {/* Avatar */}
        <div className="flex justify-center">
          <AvatarStage />
        </div>

        {/* Hero content */}
        <div>
          <p className="inline-flex items-center rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
            A library for Deaf children
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Learning you can{" "}
            <span className="bg-gradient-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent">
              see.
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-600">
            Uyono explains school subjects in Nigerian Sign Language, so every
            child can learn in the language they understand best.
          </p>

          {/* Key benefits */}
          <ul className="mt-7 space-y-4">
            {offers.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 text-base font-semibold text-slate-700"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-teal-900/15 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-teal-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Start learning
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>

            <Link
              href="/teach"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-teal-200 bg-white px-6 py-3.5 text-base font-bold text-teal-800 transition duration-300 hover:-translate-y-0.5 hover:border-teal-400 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              I'm a teacher
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
