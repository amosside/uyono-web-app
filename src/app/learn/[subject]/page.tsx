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
      <Link href="/learn" className="inline-flex items-center gap-2 font-bold text-violet-700 hover:underline">
        <ArrowLeft className="h-4 w-4" /> All subjects
      </Link>

      <div className="mt-4 flex items-center gap-4">
        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${chip}`}>
          <Icon className="h-9 w-9" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{subject.title}</h1>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {subject.topics.map((t, i) => (
          <Link
            key={t.slug}
            href={`/learn/${subject.slug}/${t.slug}`}
            className="group flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-violet-100 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-lg font-extrabold text-white">
              {i + 1}
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-slate-900">{t.title}</h2>
            <p className="mt-1 flex-1 text-slate-600">{t.summary}</p>
            <span className="mt-4 inline-flex items-center gap-2 font-bold text-violet-700">
              Watch <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}