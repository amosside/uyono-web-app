
export function LessonSkeleton() {
  return (
    <div
      className="animate-pulse space-y-6"
      aria-busy="true"
      aria-label="Loading lesson"
    >
      <div className="h-5 w-32 rounded-full bg-teal-100" />
      <div className="h-9 w-72 rounded-xl bg-teal-100" />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="aspect-video rounded-[2rem] bg-teal-100" />
        <div className="h-80 rounded-3xl bg-teal-50" />
      </div>
    </div>
  );
}

export function TopicListSkeleton() {
  return (
    <div
      className="animate-pulse space-y-6"
      aria-busy="true"
      aria-label="Loading topics"
    >
      <div className="h-5 w-28 rounded-full bg-teal-100" />

      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-2xl bg-teal-100" />
        <div className="h-9 w-56 rounded-xl bg-teal-100" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-44 rounded-3xl bg-teal-50" />
        ))}
      </div>
    </div>
  );
}

export function SubjectListSkeleton() {
  return (
    <div
      className="animate-pulse space-y-6"
      aria-busy="true"
      aria-label="Loading subjects"
    >
      <div className="h-5 w-28 rounded-full bg-teal-100" />
      <div className="h-9 w-64 rounded-xl bg-teal-100" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-48 rounded-3xl bg-teal-50" />
        ))}
      </div>
    </div>
  );
}