
import Link from "next/link";
import { subjects } from "@/lib/data";
import { themes } from "@/lib/subject-theme";

export const metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <p className="mb-2 text-sm font-extrabold uppercase tracking-[0.18em] text-teal-700">
          Explore and discover
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          What do you want to learn?
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Choose a subject and explore topics explained in an accessible,
          engaging way.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {subjects.map((s) => {
          const { icon: Icon, tile } = themes[s.theme];

          return (
            <Link
              key={s.slug}
              href={`/learn/${s.slug}`}
              className={`group flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl border border-white/70 p-4 text-center text-xl font-extrabold shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200 ${tile}`}
            >
              <span className="transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true" />
              </span>

              <span>{s.title}</span>

              <span className="text-sm font-semibold opacity-80">
                {s.topics.length}{" "}
                {s.topics.length === 1 ? "topic" : "topics"}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
