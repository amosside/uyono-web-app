export type Segment = { id: string; text: string };
export type Quiz = { question: string; answer: string };

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  segments: Segment[];
  quiz?: Quiz;
};

export type SubjectKey = "maths" | "science" | "english" | "world";

export type Subject = {
  slug: string;
  title: string;
  theme: SubjectKey;
  topics: Topic[];
};