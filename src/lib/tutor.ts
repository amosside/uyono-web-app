import { getGenerativeModel, InferenceMode } from "firebase/ai";
import type { InferenceSource } from "firebase/ai";
import type { Quiz } from "./types";
import { getAiInstance } from "./ai";

export type TutorResult = {
  kind: "answer" | "grade";
  reply: string;
  correct?: boolean;
  source?: InferenceSource;
};

const SYSTEM = `...keep your SYSTEM prompt exactly as it is...`;

const PRIMARY_MODEL = "gemini-3.5-flash-lite";
const CLOUD_MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];

const inCloudParams = {
  model: PRIMARY_MODEL,
  systemInstruction: SYSTEM,
  generationConfig: { responseMimeType: "application/json" },
};

let hybridModel: ReturnType<typeof getGenerativeModel> | null = null;
const cloudModels = new Map<string, ReturnType<typeof getGenerativeModel>>();

function getHybridModel() {
  if (!hybridModel) {
    hybridModel = getGenerativeModel(getAiInstance(), {
      mode: InferenceMode.PREFER_ON_DEVICE,
      inCloudParams,
      onDeviceParams: {
        createOptions: {
          expectedInputs: [{ type: "text", languages: ["en"] }],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
          initialPrompts: [
            { role: "system", content: [{ type: "text", value: SYSTEM }] },
          ],
        },
      },
    });
  }
  return hybridModel;
}

function getCloudModel(name: string) {
  let m = cloudModels.get(name);
  if (!m) {
    m = getGenerativeModel(getAiInstance(), {
      mode: InferenceMode.ONLY_IN_CLOUD,
      inCloudParams: { ...inCloudParams, model: name },
    });
    cloudModels.set(name, m);
  }
  return m;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function cloudWithRetry(prompt: string) {
  let lastErr: unknown;
  for (const name of CLOUD_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await getCloudModel(name).generateContent(prompt);
        console.log("Tutor cloud model:", name);
        return res;
      } catch (e) {
        lastErr = e;
        console.warn(`Tutor: ${name} attempt ${attempt + 1} failed`, e);
        if (String(e).includes("[404")) break; // model missing, skip retries
        await sleep(1000 * (attempt + 1));
      }
    }
  }
  throw lastErr;
}

function parseTutor(
  text: string,
  source?: InferenceSource
): TutorResult {
  const match = text.match(/\{[\s\S]*\}/);
  const raw = (match ? match[0] : text).trim();

  try {
    const parsed = JSON.parse(raw);
    return {
      kind: parsed.kind === "grade" ? "grade" : "answer",
      reply: String(parsed.reply ?? ""),
      correct: typeof parsed.correct === "boolean" ? parsed.correct : undefined,
      source,
    };
  } catch {
    return { kind: "answer", reply: text, source };
  }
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

  let result;
  try {
    result = await getHybridModel().generateContent(prompt);
  } catch (e) {
    console.warn("Tutor: hybrid call failed, using cloud retry", e);
    result = await cloudWithRetry(prompt);
  }

  const source = result.response.inferenceSource;
  console.log("Tutor used:", source);

  return parseTutor(result.response.text(), source);
}