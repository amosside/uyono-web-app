
import {
    collection,
    getDocs,
    query,
    where,
  } from "firebase/firestore";
  import { signInAnonymously } from "firebase/auth";
  import { auth, db } from "@/lib/firebase";
  import { subjects } from "@/lib/data";
  import { splitIntoLines } from "@/lib/segments";
  import type { Subject, Topic, Segment, Quiz } from "@/lib/types";
  
  export type Lesson = {
    id: string;
    title: string;
    summary: string;
    segments: Segment[];
    quiz?: Quiz;
  };
  
  export type CurriculumTopic = Topic & {
    lessons: Lesson[];
  };
  
  export type CurriculumSubject = Omit<Subject, "topics"> & {
    topics: CurriculumTopic[];
  };
  
  type ContributionRecord = {
    subjectSlug: string;
    subjectTitle: string;
    topicSlug: string | null;
    topicTitle: string;
    lessonTitle?: string;
    isNewTopic: boolean;
    text: string;
    lines?: string[];
    question?: string;
    answer?: string;
    status: string;
  };
  
  function slugify(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }
  
  async function ensureSignedIn() {
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }
  }
  
  export async function getCurriculum(): Promise<CurriculumSubject[]> {
    await ensureSignedIn();
  
    const base: CurriculumSubject[] = subjects.map((subject) => ({
      ...subject,
      topics: subject.topics.map((topic) => ({
        ...topic,
        lessons: [
          {
            id: `${subject.slug}-${topic.slug}`,
            title: topic.title,
            summary: topic.summary,
            segments: topic.segments,
            quiz: topic.quiz,
          },
        ],
      })),
    }));
  
    const contributionsQuery = query(
      collection(db, "contributions"),
      where("status", "==", "approved")
    );
  
    const snapshot = await getDocs(contributionsQuery);
  
    snapshot.forEach((document) => {
      const contribution = document.data() as ContributionRecord;
  
      const subject = base.find(
        (item) => item.slug === contribution.subjectSlug
      );
  
      if (!subject) return;
  
      const topicSlug = contribution.isNewTopic
        ? slugify(contribution.topicTitle)
        : contribution.topicSlug || slugify(contribution.topicTitle);
  
      let topic = subject.topics.find((item) => item.slug === topicSlug);
  
      if (!topic) {
        topic = {
          slug: topicSlug,
          title: contribution.topicTitle,
          summary: `Lessons about ${contribution.topicTitle}.`,
          segments: [],
          lessons: [],
        };
  
        subject.topics.push(topic);
      }
  
      const lines = contribution.lines?.length
        ? contribution.lines
        : splitIntoLines(contribution.text);
  
      topic.lessons.push({
        id: document.id,
        title: contribution.lessonTitle || contribution.topicTitle,
        summary: lines.slice(0, 2).join(" "),
        segments: lines.map((text, index) => ({
          id: `${document.id}-${index}`,
          text,
        })),
        quiz:
          contribution.question && contribution.answer
            ? {
                question: contribution.question,
                answer: contribution.answer,
              }
            : undefined,
      });
    });
  
    return base;
  }
  