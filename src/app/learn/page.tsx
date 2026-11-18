import Link from "next/link";
import { subjects } from "@/lib/data";
import { themes } from "@/lib/subject-theme";

export const metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
        What do you want to learn?
      </h1>
      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {subjects.map((s) => {
          const { icon: Icon, tile } = themes[s.theme];
          return (
            <Link
              key={s.slug}
              href={`/learn/${s.slug}`}
              className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl text-xl font-extrabold transition hover:-translate-y-1 ${tile}`}
            >
              <Icon className="h-16 w-16" aria-hidden="true" />
              {s.title}
              <span className="text-sm font-semibold opacity-80">
                {s.topics.length} {s.topics.length === 1 ? "topic" : "topics"}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}