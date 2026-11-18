import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebase";
import type { Quiz } from "./types";

export type TutorResult = {
  kind: "answer" | "grade";
  reply: string;
  correct?: boolean;
};

const SYSTEM = `You are Uyono's friendly tutor for Deaf primary school children in Nigeria.
Their first language is Nigerian Sign Language. English is their second language.
Rules:
- Use very short, plain sentences. Maximum 3 sentences. No idioms or slang.
- Be warm and encouraging.
- Only talk about the lesson. If the child asks about something else, say kindly that you can only help with this lesson, and bring them back to it.
- Never ask for or share personal information.
- If a QUESTION is pending and the child's message is an attempt to answer it, set "kind" to "grade".
  Mark "correct" true if the answer is essentially right. Accept spelling mistakes, grammar mistakes, short answers and different wording.
  If it is wrong, say so gently and give a small hint. Do not give the full answer.
  If it is right, praise them and add one short fact.
- Otherwise the child is asking something. Set "kind" to "answer", answer from the lesson, and set "correct" to null.
Reply with JSON only: {"kind":"answer"|"grade","reply":"...","correct":true|false|null}`;

let model: ReturnType<typeof getGenerativeModel> | null = null;

function getModel() {
  if (!model) {
    const ai = getAI(app, { backend: new GoogleAIBackend() });
    model = getGenerativeModel(ai, {
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM,
      generationConfig: { responseMimeType: "application/json" },
    });
  }
  return model;
}

export async function askTutor(input: {
  topicTitle: string;
  lessonText: string;
  quiz?: Quiz;
  message: string;
}): Promise<TutorResult> {
  const { topicTitle, lessonText, quiz, message } = input;

  const prompt = `LESSON TITLE: ${topicTitle}
LESSON TEXT: ${lessonText}
${
  quiz
    ? `QUESTION PENDING: ${quiz.question}\nCORRECT ANSWER (never reveal in full): ${quiz.answer}`
    : "QUESTION PENDING: none"
}
CHILD'S MESSAGE: ${message}`;

  const result = await getModel().generateContent(prompt);
  const raw = result.response.text().replace(/```json|```/g, "").trim();

  try {
    const parsed = JSON.parse(raw);
    return {
      kind: parsed.kind === "grade" ? "grade" : "answer",
      reply: String(parsed.reply ?? ""),
      correct: typeof parsed.correct === "boolean" ? parsed.correct : undefined,
    };
  } catch {
    return { kind: "answer", reply: raw };
  }
}