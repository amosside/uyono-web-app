import { buildPrompt, type PromptOptions } from "./prompt";
import { validate } from "./validate";
import type { Translation } from "./types";

/** Minimal shape of Firebase AI Logic's GenerativeModel, so tests can fake it. */
export interface TextModel {
  generateContent(request: string): Promise<{ response: { text(): string } }>;
}

export interface TranslateOptions extends PromptOptions {
  /** Attempts per model. Default 3. */
  maxAttempts?: number;
  /** Base wait before retrying a temporary error (grows each retry). Default 1000 ms. */
  retryDelayMs?: number;
}

export interface TranslateResult extends Translation {
  issues: string[];
  attempts: number;
  /** "on_device" or "in_cloud" when the SDK reports it; otherwise undefined. */
  source?: string;
  /** True when the primary model kept failing and the fallback model answered. */
  usedFallback?: boolean;
}

const stripFences = (s: string) => s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Temporary server trouble worth waiting out: 429/5xx, "high demand", etc. */
const isTransient = (msg: string) => /\[(429|500|502|503|504)\b|high demand|overloaded|unavailable|try again/i.test(msg);

export function createTranslator(model: TextModel, defaults: TranslateOptions = {}, fallback?: TextModel) {
  return async function translate(english: string, opts: TranslateOptions = {}): Promise<TranslateResult> {
    const text = english.trim();
    if (!text) return { items: [], unmapped: [], issues: ["Empty input."], attempts: 0 };

    const o = { ...defaults, ...opts };
    const maxAttempts = o.maxAttempts ?? 3;
    const delay = o.retryDelayMs ?? 1000;
    const prompt = buildPrompt(text, o);
    const models = fallback ? [model, fallback] : [model];
    let last: TranslateResult = { items: [], unmapped: [], issues: [], attempts: 0 };
    let attempts = 0;

    for (let m = 0; m < models.length; m++) {
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        attempts++;
        try {
          const result = await models[m].generateContent(prompt);
          const source = (result.response as unknown as { inferenceSource?: string }).inferenceSource;
          const parsed = JSON.parse(stripFences(result.response.text()));
          const { translation, issues } = validate(parsed);
          last = { ...translation, issues: [...last.issues, ...issues], attempts, source, usedFallback: m > 0 };
          if (translation.items.length > 0) return last;
          last.issues.push("No usable items returned.");
        } catch (err) {
          const msg = (err as Error).message;
          last = { ...last, attempts, issues: [...last.issues, `Attempt ${attempts} failed: ${msg}`] };
          if (isTransient(msg) && attempt < maxAttempts) await sleep(delay * attempt);
        }
      }
    }
    return last;
  };
}
