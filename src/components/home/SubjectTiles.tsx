
import Link from "next/link";
import {
  Calculator,
  FlaskConical,
  BookOpen,
  Globe,
  Sparkles,
} from "lucide-react";

const subjects = [
  {
    label: "Maths",
    icon: Calculator,
    tile: "bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100",
  },
  {
    label: "Science",
    icon: FlaskConical,
    tile: "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100",
  },
  {
    label: "English",
    icon: BookOpen,
    tile: "bg-sky-50 text-sky-700 border-sky-100 hover:bg-sky-100",
  },
  {
    label: "Our World",
    icon: Globe,
    tile: "bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100",
  },
  {
    label: "More soon",
    icon: Sparkles,
    tile: "bg-teal-50 text-teal-700 border-teal-100 hover:bg-teal-100",
  },
];

export default function SubjectTiles() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div>
        <span className="text-sm font-bold uppercase tracking-wider text-teal-700">
          Explore
        </span>

        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Pick a subject
        </h2>

        <p className="mt-2 max-w-xl text-slate-600">
          Discover different subjects and explore lessons explained in
          Nigerian Sign Language.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {subjects.map(({ label, icon: Icon, tile }) => (
          <Link
            key={label}
            href="/learn"
            className={`
              flex aspect-square flex-col items-center justify-center gap-3
              rounded-3xl border text-lg font-extrabold
              transition duration-300 hover:-translate-y-1 hover:shadow-lg
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600
              ${tile}
            `}
          >
            <Icon className="h-12 w-12" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}
