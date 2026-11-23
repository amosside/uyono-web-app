import { signById } from "./lexicon";
import type { SignItem, Translation } from "./types";

export interface Validated {
  translation: Translation;
  issues: string[];
}

/** Never trust model output. Drop invented IDs, repair direction, clean fingerspelling. */
export function validate(raw: unknown): Validated {
  const issues: string[] = [];
  const out: Translation = { items: [], unmapped: [] };
  const obj = (raw ?? {}) as { items?: unknown; unmapped?: unknown };

  if (Array.isArray(obj.unmapped)) {
    out.unmapped = obj.unmapped.filter((w): w is string => typeof w === "string" && w.trim() !== "");
  }
  if (!Array.isArray(obj.items)) {
    issues.push("Model output has no items array.");
    return { translation: out, issues };
  }

  for (const it of obj.items as Record<string, unknown>[]) {
    if (it?.type === "sign" && typeof it.id === "string") {
      const entry = signById.get(it.id);
      if (!entry) {
        issues.push(`Dropped unknown sign ID: ${it.id}`);
        continue;
      }
      const item: SignItem = { type: "sign", id: entry.id };
      if (entry.directional) {
        if (it.direction === "to_self" || it.direction === "to_other") item.direction = it.direction;
        else {
          item.direction = "to_other";
          issues.push(`${entry.id} had no direction; defaulted to to_other.`);
        }
      }
      out.items.push(item);
    } else if (it?.type === "fingerspell" && typeof it.text === "string") {
      const text = it.text.toUpperCase().replace(/[^A-Z]/g, "");
      if (text) out.items.push({ type: "fingerspell", text });
      else issues.push("Dropped empty fingerspell item.");
    } else if (it?.type === "marker" && it.kind === "question") {
      out.items.push({ type: "marker", kind: "question" });
    } else {
      issues.push(`Dropped malformed item: ${JSON.stringify(it)}`);
    }
  }
  return { translation: out, issues };
}
