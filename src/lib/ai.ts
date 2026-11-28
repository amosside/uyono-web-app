
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  InferenceMode,
  type AI,
} from "firebase/ai";

import { app } from "./firebase";
import { createNslModel, NSL_FALLBACK_MODEL } from "./nsl-translator/nsl/model";
import { createTranslator } from "./nsl-translator/nsl/translate";

let ai: AI | null = null;
let model: ReturnType<typeof getGenerativeModel> | null = null;
let translator: ReturnType<typeof createTranslator> | null = null;

// One shared AI instance. App Check is set up here once, before any model is
// created. When you move App Check into firebase.ts, delete the App Check block.
export function getAiInstance(): AI {
  if (typeof window === "undefined") {
    throw new Error("AI must run in the browser");
  }
  if (!ai) {
    ai = getAI(app, { backend: new GoogleAIBackend() });
  }
  return ai;
}

// Existing general model (tutor / tidy). Behaviour unchanged.
export function getModel() {
  if (!model) {
    model = getGenerativeModel(getAiInstance(), { mode: InferenceMode.PREFER_ON_DEVICE });
  }
  return model;
}

// NSL translator: English text -> sign IDs. "compact" keeps the prompt small
// enough for on-device inference; the result's `source` says where it ran.
export function getNslTranslator() {
  if (!translator) {
    const instance = getAiInstance();
    translator = createTranslator(
      createNslModel(instance, { preferOnDevice: true }),
      { mode: "compact" },
      // Cloud-only backup model, used if the main one keeps failing (e.g. "high demand").
      createNslModel(instance, { model: NSL_FALLBACK_MODEL }),
    );
  }
  return translator;
}