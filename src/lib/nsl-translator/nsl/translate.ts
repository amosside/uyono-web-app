import { buildPrompt, type PromptOptions } from "./prompt";
import { validate } from "./validate";
import type { Translation } from "./types";

/** Minimal shape of Firebase AI Logic's GenerativeModel, so tests can fake it. */
export interface TextModel {
  generateContent(request: string): Promise<{ response: { text(): string } }>;
}

export interface TranslateOptions extends PromptOptions {
  maxAttempts?: number;
}

export interface TranslateResult extends Translation {
  issues: string[];
  attempts: number;
  /** "on_device" or "in_cloud" when the SDK reports it; otherwise undefined. */
  source?: string;
}

const stripFences = (s: string) => s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();

export function createTranslator(model: TextModel, defaults: TranslateOptions = {}) {
  return async function translate(english: string, opts: TranslateOptions = {}): Promise<TranslateResult> {
    const text = english.trim();
    if (!text) return { items: [], unmapped: [], issues: ["Empty input."], attempts: 0 };

    const o = { ...defaults, ...opts };
    const maxAttempts = o.maxAttempts ?? 2;
    const prompt = buildPrompt(text, o);
    let last: TranslateResult = { items: [], unmapped: [], issues: [], attempts: 0 };

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        const source = (result.response as unknown as { inferenceSource?: string }).inferenceSource;
        const parsed = JSON.parse(stripFences(result.response.text()));
        const { translation, issues } = validate(parsed);
        last = { ...translation, issues, attempts: attempt, source };
        if (translation.items.length > 0) return last;
        last.issues.push("No usable items returned.");
      } catch (err) {
        last = { ...last, attempts: attempt, issues: [...last.issues, `Attempt ${attempt} failed: ${(err as Error).message}`] };
      }
    }
    return last;
  };
}
