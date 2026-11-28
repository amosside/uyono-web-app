import { SubjectTopicsClient } from "@/components/learn/CurriculumBrowser";
import { Suspense } from "react";
import { TopicListSkeleton } from "@/components/learn/Skeletons";

type Props = {
  params: Promise<{
    subject: string;
  }>;
};

async function SubjectContent({ params }: Props) {
  const { subject } = await params;

  return <SubjectTopicsClient slug={subject} />;
}

export default function SubjectPage({ params }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Suspense fallback={<TopicListSkeleton />}>
        <SubjectContent params={params} />
      </Suspense>
    </section>
  );
}