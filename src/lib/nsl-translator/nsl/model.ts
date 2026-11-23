import { getGenerativeModel, InferenceMode, type AI } from "firebase/ai";
import { buildNslJsonSchema, buildNslSchema } from "./schema";
import { signIds } from "./lexicon";

export const NSL_CLOUD_MODEL = process.env.NEXT_PUBLIC_NSL_MODEL || "gemini-3.8-flash";


export function createNslModel(ai: AI, opts: { preferOnDevice?: boolean } = {}) {
  return getGenerativeModel(ai, {
    mode: opts.preferOnDevice ? InferenceMode.PREFER_ON_DEVICE : InferenceMode.ONLY_IN_CLOUD,
    onDeviceParams: {
      promptOptions: { responseConstraint: buildNslJsonSchema(signIds) },
    },
    inCloudParams: {
      model: NSL_CLOUD_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: buildNslSchema(signIds),
      },
    },
  });
}