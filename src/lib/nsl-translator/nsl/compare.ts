import { canonicalId } from "./lexicon";
import type { ExampleEntry, SignItem } from "./types";

/** Comparable form of a sequence. PRON_I and PRON_ME compare equal. */
export function toTokens(items: SignItem[]): string[] {
  return items.map((i) => {
    if (i.type === "sign") return canonicalId(i.id) + (i.direction ? `:${i.direction}` : "");
    if (i.type === "fingerspell") return `FS:${i.text}`;
    return `?${i.kind}`;
  });
}

const same = (a: SignItem[], b: SignItem[]) => {
  const x = toTokens(a), y = toTokens(b);
  return x.length === y.length && x.every((t, i) => t === y[i]);
};

export function matchesExpected(actual: SignItem[], expected: Pick<ExampleEntry, "items" | "altItems">): boolean {
  return same(actual, expected.items) || (expected.altItems ? same(actual, expected.altItems) : false);
}
