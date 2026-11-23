import { matchesExpected } from "./compare";
import type { TranslateResult } from "./translate";
import type { ExampleEntry, HoldoutEntry, SignItem } from "./types";

type Translate = (english: string) => Promise<TranslateResult>;
type Expected = Pick<ExampleEntry, "english" | "items" | "altItems">;

export interface EvalReport {
  total: number;
  passed: number;
  failures: { english: string; got: SignItem[]; issues: string[] }[];
}

export async function runEval(translate: Translate, cases: Expected[]): Promise<EvalReport> {
  const failures: EvalReport["failures"] = [];
  for (const c of cases) {
    const r = await translate(c.english);
    if (!matchesExpected(r.items, c)) failures.push({ english: c.english, got: r.items, issues: r.issues });
  }
  return { total: cases.length, passed: cases.length - failures.length, failures };
}

/** Held-out sentences whose answers you have filled in (items != null). */
export function answeredHoldout(h: HoldoutEntry[]): Expected[] {
  return h.filter((x): x is HoldoutEntry & { items: SignItem[] } => x.items !== null);
}
