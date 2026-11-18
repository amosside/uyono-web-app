import type { Subject } from "./types";

export const subjects: Subject[] = [
  {
    slug: "science",
    title: "Science",
    theme: "science",
    topics: [
      {
        slug: "water-cycle",
        title: "The Water Cycle",
        summary: "How water goes up and comes down again.",
        segments: [
          { id: "s1", text: "Water is all around us." },
          { id: "s2", text: "The sun heats water in rivers and the sea." },
          { id: "s3", text: "The water goes up into the sky as vapour." },
          { id: "s4", text: "High in the sky it gets cold and makes clouds." },
          { id: "s5", text: "Rain falls from the clouds back to the ground." },
        ],
        quiz: {
          question: "What makes the water go up into the sky?",
          answer: "The sun heats the water.",
        },
      },
      {
        slug: "parts-of-the-body",
        title: "Parts of the Body",
        summary: "Learn what each part of your body does.",
        segments: [
          { id: "b1", text: "Your body has many parts." },
          { id: "b2", text: "Your head holds your brain." },
          { id: "b3", text: "Your eyes help you see." },
          { id: "b4", text: "Your hands help you sign, write and hold things." },
          { id: "b5", text: "Your legs help you walk and run." },
        ],
        quiz: { question: "Which part of the body helps you see?", answer: "The eyes." },
      },
    ],
  },
  {
    slug: "maths",
    title: "Maths",
    theme: "maths",
    topics: [
      {
        slug: "counting-to-five",
        title: "Counting to Five",
        summary: "Count from one to five.",
        segments: [
          { id: "m1", text: "Let us count to five." },
          { id: "m2", text: "One, two, three, four, five." },
          { id: "m3", text: "Count the fingers on one hand." },
          { id: "m4", text: "You have five fingers on one hand." },
        ],
        quiz: { question: "How many fingers are on one hand?", answer: "Five." },
      },
    ],
  },
  {
    slug: "english",
    title: "English",
    theme: "english",
    topics: [
      {
        slug: "the-alphabet",
        title: "The Alphabet",
        summary: "Letters, words and sentences.",
        segments: [
          { id: "e1", text: "The English alphabet has 26 letters." },
          { id: "e2", text: "Letters make words." },
          { id: "e3", text: "Words make sentences." },
        ],
        quiz: { question: "How many letters are in the alphabet?", answer: "26." },
      },
    ],
  },
  {
    slug: "our-world",
    title: "Our World",
    theme: "world",
    topics: [
      {
        slug: "our-country",
        title: "Our Country",
        summary: "Learn about Nigeria.",
        segments: [
          { id: "w1", text: "We live in Nigeria." },
          { id: "w2", text: "Nigeria is in Africa." },
          { id: "w3", text: "Lagos and Abuja are big cities in Nigeria." },
        ],
        quiz: { question: "Which continent is Nigeria in?", answer: "Africa." },
      },
    ],
  },
];

export const getSubject = (slug: string) => subjects.find((s) => s.slug === slug);

export const getTopic = (subjectSlug: string, topicSlug: string) =>
  getSubject(subjectSlug)?.topics.find((t) => t.slug === topicSlug);