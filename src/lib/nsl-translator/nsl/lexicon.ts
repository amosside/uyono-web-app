import signsData from "./data/signs.json";
import examplesData from "./data/examples.json";
import type { ExampleEntry, SignEntry } from "./types";

export const signs = signsData as unknown as SignEntry[];
export const examples = examplesData as unknown as ExampleEntry[];

export const signById = new Map(signs.map((s) => [s.id, s]));
export const signIds = signs.map((s) => s.id);

/** Collapse interchangeable signs (PRON_I / PRON_ME) to one comparable ID. */
export function canonicalId(id: string): string {
  const entry = signById.get(id);
  const group = [id, ...(entry?.equivalentTo ?? [])];
  return group.sort()[0];
}
