import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { app } from "./firebase";

const SYSTEM = `You help teachers prepare lessons for Deaf children aged 5 to 8 in Nigeria.
Their first language is Nigerian Sign Language. English is their second language.
Rewrite the teacher's text so it is easy to sign and easy to read:
- Add correct punctuation and capital letters.
- One idea per sentence. Short sentences, about 4 to 10 words.
- Simple words, present tense, no idioms.
- Keep every fact, number and symbol exactly as the teacher gave it. Do not add new facts. Do not remove facts.
Reply with JSON only: {"lines":["sentence one","sentence two"]}`;

let model: ReturnType<typeof getGenerativeModel> | null = null;

export async function simplifyForKids(text: string, subject: string): Promise<string> {
  if (!model) {
    const ai = getAI(app, { backend: new GoogleAIBackend() });
    model = getGenerativeModel(ai, {
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM,
      generationConfig: { responseMimeType: "application/json" },
    });
  }

  const res = await model.generateContent(`SUBJECT: ${subject}\nTEXT:\n${text}`);
  const raw = res.response.text().replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(raw);

  const lines: string[] = Array.isArray(parsed.lines)
    ? parsed.lines.map((l: unknown) => String(l).trim()).filter(Boolean)
    : [];
  if (!lines.length) throw new Error("Empty result");
  return lines.join("\n");
}