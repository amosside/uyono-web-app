import { initializeApp, getApps } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  InferenceMode,
} from "firebase/ai";

import {app} from "./firebase";

let model: ReturnType<typeof getGenerativeModel> | null = null;

export function getModel() {
  if (typeof window === "undefined") {
    throw new Error("getModel() must run in the browser");
  }

  if (!model) {
   

    // App Check (AI Logic enforces it). Debug token in dev, reCAPTCHA in prod.
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (process.env.NODE_ENV === "development") {
      (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    if (siteKey || process.env.NODE_ENV === "development") {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(siteKey || "unused-in-dev"),
        isTokenAutoRefreshEnabled: true,
      });
    }

    const ai = getAI(app, { backend: new GoogleAIBackend() });
    model = getGenerativeModel(ai, { mode: InferenceMode.PREFER_ON_DEVICE });
  }

  return model;
}