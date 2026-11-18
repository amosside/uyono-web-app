import Link from "next/link";
import { ArrowRight, Mic, Save } from "lucide-react";

function MiniAvatar({ size = "h-14 w-14" }: { size?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-full bg-violet-200 ${size}`}>
      <div className="absolute left-1/2 top-[22%] h-[38%] w-[38%] -translate-x-1/2 rounded-full bg-[#8d5524]" />
      <div className="absolute -bottom-1/4 left-1/2 h-1/2 w-[80%] -translate-x-1/2 rounded-full bg-violet-600" />
    </div>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-md">
      <div className="flex items-center gap-1.5 border-b border-violet-100 bg-violet-50 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function LearnerPreview() {
  return (
    <Frame>
      <div className="flex gap-2">
        <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">Science</span>
        <span className="rounded-lg bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700">Maths</span>
        <span className="rounded-lg bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">English</span>
      </div>
      <div className="mt-4 flex items-center gap-4 rounded-xl bg-violet-50 p-3">
        <MiniAvatar size="h-20 w-20" />
        <div className="flex-1 space-y-2">
          <p className="text-sm font-extrabold text-slate-800">The Water Cycle</p>
          <div className="h-2 w-full rounded-full bg-violet-100">
            <div className="h-2 w-2/3 rounded-full bg-violet-500" />
          </div>
          <div className="h-2 w-3/4 rounded-full bg-slate-100" />
        </div>
      </div>
    </Frame>
  );
}

function TeacherPreview() {
  return (
    <Frame>
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white ring-4 ring-violet-200">
          <Mic className="h-5 w-5" />
        </span>
        <div className="flex-1 space-y-2">
          <div className="h-2.5 w-full rounded-full bg-slate-200" />
          <div className="h-2.5 w-4/5 rounded-full bg-slate-200" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-violet-50 p-3">
        <MiniAvatar />
        <p className="flex-1 text-sm font-bold text-slate-700">Preview in sign</p>
        <span className="flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white">
          <Save className="h-3.5 w-3.5" /> Save
        </span>
      </div>
    </Frame>
  );
}

function PathCard({
  tag,
  title,
  text,
  href,
  cta,
  accent,
  children,
}: {
  tag: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <article className="flex flex-col rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-violet-100">
      <span className={`self-start rounded-full px-4 py-4 text-sm font-bold ${accent}`}>{tag}</span>
      <h3 className="mt-3 text-2xl font-extrabold text-slate-900">{title}</h3>
      <p className="mt-1 text-slate-600">{text}</p>
      <div className="mt-5 flex-1">{children}</div>
      <Link
        href={href}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-3.5 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-700"
      >
        {cta} <ArrowRight className="h-5 w-5" />
      </Link>
    </article>
  );
}

export default function PathCards() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Who are you?</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <PathCard
          tag="For learners"
          title="Learn with Uyono"
          text="Choose a topic and watch it explained in sign."
          href="/learn"
          cta="Start learning"
          accent="bg-emerald-100 text-emerald-700"
        >
          <LearnerPreview />
        </PathCard>
        <PathCard
          tag="For teachers"
          title="Add a lesson"
          text="Speak or type. Uyono shows it in sign, and you save it for the kids."
          href="/teach"
          cta="Open teacher space"
          accent="bg-violet-100 text-violet-700"
        >
          <TeacherPreview />
        </PathCard>
      </div>
    </section>
  );
}