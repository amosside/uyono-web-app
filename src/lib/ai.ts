
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  InferenceMode,
  type AI,
} from "firebase/ai";

import {app} from "./firebase";
import { createNslModel } from "./nsl-translator/nsl/model";
import { createTranslator } from "./nsl-translator/nsl/translate";


let ai: AI | null = null;
let model: ReturnType<typeof getGenerativeModel> | null = null;
let translator: ReturnType<typeof createTranslator> | null = null;


function getAiInstance(): AI {
  if (typeof window === "undefined") {
    throw new Error("AI must run in browser");
  }

  if(!ai) {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (process.env.NODE_ENV === "development") {
      (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    if (siteKey || process.env.NODE_ENV === "development") {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(siteKey || "unused-in-dev"),
        isTokenAutoRefreshEnabled: true,
      })
    }

    ai = getAI(app, {backend: new GoogleAIBackend() })
  }
  return ai;
}

export function getModel() {
 if (!model) {
  model = getGenerativeModel(getAiInstance(), {
    mode: InferenceMode.PREFER_ON_DEVICE
  })
 }
 return model;
}

export function getNslTranslator() {
  if (!translator) {
    translator = createTranslator(createNslModel(getAiInstance(), {
      preferOnDevice: true
    }), {
      mode: "compact",
    });
  }
  return translator;
}