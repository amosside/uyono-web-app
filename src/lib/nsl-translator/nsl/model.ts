import { getGenerativeModel, InferenceMode, type AI } from "firebase/ai";
import { buildNslJsonSchema, buildNslSchema } from "./schema";
import { signIds } from "./lexicon";

/**
 * Cloud model. Firebase AI Logic retires models over time, so override it with
 * NEXT_PUBLIC_NSL_MODEL in .env.local (restart the dev server) instead of editing code.
 * Valid today: "gemini-3.8-flash" or "gemini-3.5-flash-lite".
 */
export const NSL_CLOUD_MODEL = process.env.NEXT_PUBLIC_NSL_MODEL || "gemini-3.8-flash";
/** Used when the main model keeps failing (e.g. "high demand"). */
export const NSL_FALLBACK_MODEL = process.env.NEXT_PUBLIC_NSL_FALLBACK_MODEL || "gemini-3.5-flash-lite";

/**
 * Build the translator model from the AI instance your AI service already
 * creates (the one that sits behind App Check).
 *
 * - In the cloud, the Firebase Schema forces valid JSON with real sign IDs.
 * - On device, the same shape is passed as a JSON Schema responseConstraint.
 */
export function createNslModel(ai: AI, opts: { preferOnDevice?: boolean; model?: string } = {}) {
  return getGenerativeModel(ai, {
    mode: opts.preferOnDevice ? InferenceMode.PREFER_ON_DEVICE : InferenceMode.ONLY_IN_CLOUD,
    onDeviceParams: {
      promptOptions: { responseConstraint: buildNslJsonSchema(signIds) },
    },
    inCloudParams: {
      model: opts.model ?? NSL_CLOUD_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: buildNslSchema(signIds),
      },
    },
  });
}
