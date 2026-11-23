
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getSubject, subjects } from "@/lib/data";
import { themes } from "@/lib/subject-theme";
import { TopicListSkeleton } from "@/components/learn/Skeletons";

type Params = Promise<{ subject: string }>;

export function generateStaticParams() {
  return subjects.map((s) => ({ subject: s.slug }));
}

export default function SubjectPage({ params }: { params: Params }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Suspense fallback={<TopicListSkeleton />}>
        <SubjectContent params={params} />
      </Suspense>
    </section>
  );
}

async function SubjectContent({ params }: { params: Params }) {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  const { icon: Icon, chip } = themes[subject.theme];

  return (
    <>
      <Link
        href="/learn"
        className="inline-flex items-center gap-2 rounded-lg font-bold text-teal-700 transition hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-4"
      >
        <ArrowLeft className="h-4 w-4" />
        All subjects
      </Link>

      <div className="mt-5 flex items-center gap-4">
        <span
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${chip}`}
        >
          <Icon className="h-9 w-9" aria-hidden="true" />
        </span>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-teal-700">
            Explore subject
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {subject.title}
          </h1>
        </div>
      </div>

      <p className="mt-5 max-w-2xl text-slate-600">
        Choose a topic below to start learning. You can watch the lesson and
        replay it whenever you need.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {subject.topics.map((t, i) => (
          <Link
            key={t.slug}
            href={`/learn/${subject.slug}/${t.slug}`}
            className="group flex flex-col rounded-3xl border border-teal-100 bg-white p-6 shadow-[0_4px_20px_rgba(15,118,110,0.05)] transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_12px_30px_rgba(15,118,110,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-100"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 text-lg font-extrabold text-white shadow-sm shadow-teal-700/20">
              {i + 1}
            </span>

            <h2 className="mt-4 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-teal-800">
              {t.title}
            </h2>

            <p className="mt-2 flex-1 leading-relaxed text-slate-600">
              {t.summary}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">
              Watch lesson
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
