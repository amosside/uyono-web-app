
// import Link from "next/link";
// import { subjects } from "@/lib/data";
// import { themes } from "@/lib/subject-theme";
import { LearnHomeClient } from "@/components/learn/CurriculumBrowser";

export const metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <LearnHomeClient/>
    </section>
  );
}
