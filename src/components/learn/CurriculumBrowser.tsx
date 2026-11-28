"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {ArrowLeft, ArrowRight} from "lucide-react";
import { getCurriculum } from "@/lib/curriculum";
import type { CurriculumSubject } from "@/lib/curriculum";
import {themes} from "@/lib/subject-theme";
import LessonPlayer from "./LessonPlayer";
import {LessonSkeleton, TopicListSkeleton, SubjectListSkeleton} from "./Skeletons";

function useCurriculum() {
  const [subjects, setSubjects] = useState<CurriculumSubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCurriculum()
      .then(setSubjects)
      .catch((err: unknown) => {
        console.error("Curriculum loading failed:", err);
        setError("Could not load lessons. Please refresh and try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  return { subjects, loading, error};
}

function Loading() {
    return (
        <div className="rounded-3xl bg-teal-50 p-8 text-center font-semibold text-teal-800">
        Loading lessons...
      </div>
    )
}

function LoadError({ message }: { message: string }) {
    return (
      <p role="alert" className="rounded-2xl bg-rose-50 p-5 font-semibold text-rose-700">
        {message}
      </p>
    );
  }
  
  export function LearnHomeClient() {
    const { subjects, loading, error } = useCurriculum();
  
    if (loading) return <SubjectListSkeleton />;
    if (error) return <LoadError message={error} />;
  
    return (
      <>
        <div className="mb-8">
          <p className="mb-2 text-sm font-extrabold uppercase tracking-[0.18em] text-teal-700">
            Explore and discover
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            What do you want to learn?
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Choose a subject and explore topics explained in an accessible,
            engaging way.
          </p>
        </div>
  
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {subjects.map((subject) => {
            const { icon: Icon, tile } = themes[subject.theme];
  
            return (
              <Link
                key={subject.slug}
                href={`/learn/${subject.slug}`}
                className={`group flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl border border-white/70 p-4 text-center text-xl font-extrabold shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200 ${tile}`}
              >
                <Icon className="h-14 w-14 transition-transform group-hover:scale-110 sm:h-16 sm:w-16" />
                <span>{subject.title}</span>
                <span className="text-sm font-semibold opacity-80">
                  {subject.topics.length}{" "}
                  {subject.topics.length === 1 ? "topic" : "topics"}
                </span>
              </Link>
            );
          })}
        </div>
      </>
    );
  }
  
  export function SubjectTopicsClient({ slug }: { slug: string }) {
    const { subjects, loading, error } = useCurriculum();
  
    if (loading) return <TopicListSkeleton />;
    if (error) return <LoadError message={error} />;
  
    const subject = subjects.find((item) => item.slug === slug);
    if (!subject) return <p>Subject not found.</p>;
  
    const { icon: Icon, chip } = themes[subject.theme];
  
    return (
      <>
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 rounded-lg font-bold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="h-4 w-4" />
          All subjects
        </Link>
  
        <div className="mt-5 flex items-center gap-4">
          <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${chip}`}>
            <Icon className="h-9 w-9" />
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
          Choose a topic below to explore its lessons.
        </p>
  
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subject.topics.map((topic, index) => (
            <Link
              key={topic.slug}
              href={`/learn/${subject.slug}/${topic.slug}`}
              className="group flex flex-col rounded-3xl border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 text-lg font-extrabold text-white">
                {index + 1}
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-slate-900 group-hover:text-teal-800">
                {topic.title}
              </h2>
              <p className="mt-2 flex-1 leading-relaxed text-slate-600">
                {topic.summary}
              </p>
              <span className="mt-4 text-sm font-bold text-teal-700">
                {topic.lessons.length}{" "}
                {topic.lessons.length === 1 ? "lesson" : "lessons"}
                <ArrowRight className="ml-2 inline h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </>
    );
  }
  
  export function TopicLessonsClient({
    subjectSlug,
    topicSlug,
  }: {
    subjectSlug: string;
    topicSlug: string;
  }) {
    const { subjects, loading, error } = useCurriculum();
  
    if (loading) return <TopicListSkeleton />;
    if (error) return <LoadError message={error} />;
  
    const subject = subjects.find((item) => item.slug === subjectSlug);
    const topic = subject?.topics.find((item) => item.slug === topicSlug);
  
    if (!subject || !topic) return <p>Topic not found.</p>;
  
    return (
      <>
        <Link
          href={`/learn/${subject.slug}`}
          className="inline-flex items-center gap-2 font-bold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {subject.title}
        </Link>
  
        <div className="mb-6 mt-5">
          <p className="text-sm font-bold uppercase tracking-wider text-teal-700">
            Learning topic
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {topic.title}
          </h1>
          <p className="mt-2 text-slate-600">{topic.summary}</p>
        </div>
  
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topic.lessons.map((lesson, index) => (
            <Link
              key={lesson.id}
              href={`/learn/${subject.slug}/${topic.slug}/${lesson.id}`}
              className="group rounded-3xl border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
            >
              <span className="text-sm font-bold text-teal-700">
                Lesson {index + 1}
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-slate-900 group-hover:text-teal-800">
                {lesson.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lesson.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-teal-700">
                Start lesson
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </>
    );
  }
  
  export function LessonClient({
    subjectSlug,
    topicSlug,
    lessonId,
  }: {
    subjectSlug: string;
    topicSlug: string;
    lessonId: string;
  }) {
    const { subjects, loading, error } = useCurriculum();
  
    if (loading) return <LessonSkeleton />;
    if (error) return <LoadError message={error} />;
  
    const subject = subjects.find((item) => item.slug === subjectSlug);
    const topic = subject?.topics.find((item) => item.slug === topicSlug);
    const lesson = topic?.lessons.find((item) => item.id === lessonId);
  
    if (!subject || !topic || !lesson) return <p>Lesson not found.</p>;
  
    return (
      <>
        <Link
          href={`/learn/${subject.slug}/${topic.slug}`}
          className="inline-flex items-center gap-2 font-bold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic.title}
        </Link>
  
        <div className="mb-6 mt-5">
          <p className="text-sm font-bold uppercase tracking-wider text-teal-700">
            {subject.title} / {topic.title}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {lesson.title}
          </h1>
        </div>
  
        <LessonPlayer topic={lesson} />
      </>
    );
  }