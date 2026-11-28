import { Suspense } from "react";
import { TopicLessonsClient } from "@/components/learn/CurriculumBrowser";
import { TopicListSkeleton } from "../../../../components/learn/Skeletons";

type Props = {
  params: Promise<{
    subject: string;
    topic: string;
  }>;
};

async function TopicContent({ params }: Props) {
  const { subject, topic } = await params;

  return (
    <TopicLessonsClient
      subjectSlug={subject}
      topicSlug={topic}
    />
  );
}

export default function TopicPage({ params }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Suspense fallback={<TopicListSkeleton />}>
        <TopicContent params={params} />
      </Suspense>
    </section>
  );
}