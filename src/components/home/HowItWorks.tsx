
import { MousePointerClick, Hand, Repeat } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Choose",
    text: "Pick a subject and a topic.",
  },
  {
    icon: Hand,
    title: "Watch",
    text: "Uyono signs the lesson for you.",
  },
  {
    icon: Repeat,
    title: "Replay",
    text: "Watch again until you get it.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-teal-50/70 py-16">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/80 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section heading */}
        <div className="max-w-xl">
          <span className="text-sm font-bold uppercase tracking-wider text-teal-700">
            Simple and accessible
          </span>

          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            How it works
          </h2>

          <p className="mt-2 text-slate-600">
            Learning with Uyono is simple. Just follow three easy steps.
          </p>
        </div>

        {/* Steps */}
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative rounded-3xl border border-teal-100 bg-white p-6 shadow-sm shadow-teal-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-900/10"
            >
              {/* Step number */}
              <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-teal-700 text-lg font-extrabold text-white shadow-md shadow-teal-900/15">
                {i + 1}
              </span>

              {/* Icon */}
              <div className="mt-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                {title}
              </h3>

              <p className="mt-1 leading-relaxed text-slate-600">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
