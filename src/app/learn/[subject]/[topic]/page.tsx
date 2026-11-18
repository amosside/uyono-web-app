import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSubject, getTopic, subjects } from "@/lib/data";
import LessonPlayer from "@/components/learn/LessonPlayer";
import { LessonSkeleton } from "@/components/learn/Skeletons";

type Params = Promise<{ subject: string; topic: string }>;

export function generateStaticParams() {
  return subjects.flatMap((s) =>
    s.topics.map((t) => ({ subject: s.slug, topic: t.slug }))
  );
}

export default function TopicPage({ params }: { params: Params }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Suspense fallback={<LessonSkeleton />}>
        <TopicContent params={params} />
      </Suspense>
    </section>
  );
}

async function TopicContent({ params }: { params: Params }) {
  const { subject: subjectSlug, topic: topicSlug } = await params;
  const subject = getSubject(subjectSlug);
  const topic = getTopic(subjectSlug, topicSlug);
  if (!subject || !topic) notFound();

  return (
    <>
      <Link
        href={`/learn/${subject.slug}`}
        className="inline-flex items-center gap-2 font-bold text-violet-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> {subject.title}
      </Link>
      <h1 className="mb-6 mt-3 text-3xl font-extrabold text-slate-900">{topic.title}</h1>
      <LessonPlayer topic={topic} />
    </>
  );
}