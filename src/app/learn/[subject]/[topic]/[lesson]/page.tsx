import { Suspense } from "react";
import { LessonClient } from "@/components/learn/CurriculumBrowser";
import { LessonSkeleton } from "@/components/learn/Skeletons";

type Props = {
  params: Promise<{
    subject: string;
    topic: string;
    lesson: string;
  }>;
};

async function LessonContent({ params }: Props) {
  const { subject, topic, lesson } = await params;

  return (
    <LessonClient
      subjectSlug={subject}
      topicSlug={topic}
      lessonId={lesson}
    />
  );
}

export default function LessonPage({ params }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Suspense fallback={<LessonSkeleton />}>
        <LessonContent params={params} />
      </Suspense>
    </section>
  );
}