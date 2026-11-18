import Link from "next/link";
import { Calculator, FlaskConical, BookOpen, Globe, Sparkles } from "lucide-react";

const subjects = [
  { label: "Maths", icon: Calculator, tile: "bg-rose-100 text-rose-700 hover:bg-rose-200" },
  { label: "Science", icon: FlaskConical, tile: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" },
  { label: "English", icon: BookOpen, tile: "bg-sky-100 text-sky-700 hover:bg-sky-200" },
  { label: "Our World", icon: Globe, tile: "bg-amber-100 text-amber-700 hover:bg-amber-200" },
  { label: "More soon", icon: Sparkles, tile: "bg-violet-100 text-violet-700 hover:bg-violet-200" },
];

export default function SubjectTiles() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        Pick a subject
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {subjects.map(({ label, icon: Icon, tile }) => (
          <Link
            key={label}
            href="/learn"
            className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl text-lg font-extrabold transition hover:-translate-y-1 ${tile}`}
          >
            <Icon className="h-12 w-12" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}