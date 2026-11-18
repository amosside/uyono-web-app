import { MousePointerClick, Hand, Repeat } from "lucide-react";

const steps = [
  { icon: MousePointerClick, title: "Choose", text: "Pick a subject and a topic." },
  { icon: Hand, title: "Watch", text: "Uyono signs the lesson for you." },
  { icon: Repeat, title: "Replay", text: "Watch again until you get it." },
];

export default function HowItWorks() {
  return (
    <section className="bg-violet-50/70 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">How it works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-violet-100">
              <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <Icon className="mt-3 h-12 w-12 text-violet-600" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-extrabold text-slate-900">{title}</h3>
              <p className="mt-1 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}