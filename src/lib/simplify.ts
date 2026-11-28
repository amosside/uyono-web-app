import { getGenerativeModel, InferenceMode } from "firebase/ai";
import type { InferenceSource } from "firebase/ai";
import { getAiInstance } from "./ai";
import { NSL_FALLBACK_MODEL } from "../lib/nsl-translator/nsl/model";

const SYSTEM = `You help teachers prepare lessons for Deaf children aged 5 to 8 in Nigeria.
Their first language is Nigerian Sign Language. English is their second language.
Rewrite the teacher's text so it is easy to sign and easy to read:
- Add correct punctuation and capital letters.
- One idea per sentence. Short sentences, about 4 to 10 words.
- Simple words, present tense, no idioms.
- Keep every fact, number and symbol exactly as the teacher gave it. Do not add new facts. Do not remove facts.
Reply with JSON only: {"lines":["sentence one","sentence two"]}`;

export type SimplifyResult = { text: string; source?: InferenceSource };

const PRIMARY_MODEL = "gemini-3.5-flash-lite";
// Tried in order if the primary keeps failing (503 overloaded, 404 retired).
const CLOUD_MODELS = Array.from(
  new Set([PRIMARY_MODEL, "gemini-3.5-flash-lite"])
);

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
        console.log("Tidy cloud model:", name);
        return res;
      } catch (e) {
        lastErr = e;
        console.warn(`Tidy: ${name} attempt ${attempt + 1} failed`, e);
        if (String(e).includes("[404")) break;
        await sleep(1000 * (attempt + 1));
      }
    }
  }
  throw lastErr;
}

function parseLines(rawText: string): string {
  const match = rawText.match(/\{[\s\S]*\}/);
  const parsed = JSON.parse(match ? match[0] : rawText);

  const lines: string[] = Array.isArray(parsed.lines)
    ? parsed.lines.map((l: unknown) => String(l).trim()).filter(Boolean)
    : [];
  if (!lines.length) throw new Error("Empty result");
  return lines.join("\n");
}

export async function simplifyWithSource(
  text: string,
  subject: string
): Promise<SimplifyResult> {
  const prompt = `SUBJECT: ${subject}\nTEXT:\n${text}`;

  let res;
  try {
    res = await getHybridModel().generateContent(prompt);
  } catch (e) {
    console.warn("Tidy: hybrid call failed, using cloud retry", e);
    res = await cloudWithRetry(prompt);
  }

  const source = res.response.inferenceSource;
  console.log("Tidy used:", source);

  try {
    return { text: parseLines(res.response.text()), source };
  } catch (err) {
    if (!String(source).toLowerCase().includes("device")) throw err;

    const cloud = await cloudWithRetry(prompt);
    return {
      text: parseLines(cloud.response.text()),
      source: cloud.response.inferenceSource,
    };
  }
}

export async function simplifyForKids(
  text: string,
  subject: string
): Promise<string> {
  return (await simplifyWithSource(text, subject)).text;
}