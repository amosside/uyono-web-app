import { describe, expect, it } from "vitest";
import { examples, signById } from "./lexicon";
import { validate } from "./validate";
import { buildPrompt, matchSigns } from "./prompt";
import { matchesExpected } from "./compare";
import { createTranslator, type TextModel } from "./translate";
import { runEval } from "./eval";

const fake = (...replies: string[]): TextModel => {
  let i = 0;
  return { generateContent: async () => ({ response: { text: () => replies[Math.min(i++, replies.length - 1)] } }) };
};

describe("data integrity", () => {
  it("every example uses real sign IDs", () => {
    for (const e of examples)
      for (const it of [...e.items, ...(e.altItems ?? [])])
        if (it.type === "sign") expect(signById.has(it.id), `${e.n}: ${it.id}`).toBe(true);
  });
  it("directional signs always carry a direction in examples", () => {
    for (const e of examples)
      for (const it of e.items)
        if (it.type === "sign" && signById.get(it.id)?.directional) expect(it.direction, `${e.n}`).toBeTruthy();
  });
  it("compound components exist", () => {
    for (const s of signById.values()) for (const c of s.components) expect(signById.has(c), `${s.id}->${c}`).toBe(true);
  });
});

describe("validate", () => {
  it("drops invented IDs and repairs direction", () => {
    const r = validate({ items: [{ type: "sign", id: "FAKE_SIGN" }, { type: "sign", id: "VERB_HELP" }, { type: "fingerspell", text: "ada!" }] });
    expect(r.translation.items).toEqual([{ type: "sign", id: "VERB_HELP", direction: "to_other" }, { type: "fingerspell", text: "ADA" }]);
    expect(r.issues.length).toBe(2);
  });
});

describe("compare", () => {
  it("treats I and ME as the same, and accepts alternative WANT order", () => {
    const ex = examples.find((e) => e.n === 6)!;
    expect(matchesExpected([{ type: "sign", id: "PRON_ME" }, { type: "sign", id: "VERB_WANT" }, { type: "sign", id: "NOUN_WATER" }], ex)).toBe(true);
    expect(matchesExpected([{ type: "sign", id: "PRON_I" }, { type: "sign", id: "NOUN_WATER" }, { type: "sign", id: "VERB_WANT" }], ex)).toBe(true);
    expect(matchesExpected([{ type: "sign", id: "PRON_I" }, { type: "sign", id: "NOUN_FOOD" }, { type: "sign", id: "VERB_WANT" }], ex)).toBe(false);
  });
});

describe("prompt", () => {
  it("compact mode picks the relevant signs and is smaller than full", () => {
    const ids = matchSigns("I do not want water.").map((s) => s.id);
    expect(ids).toEqual(expect.arrayContaining(["PRON_I", "NEG_NOT", "VERB_WANT", "NOUN_WATER"]));
    const compact = buildPrompt("I do not want water.", { mode: "compact" });
    expect(compact.length).toBeLessThan(buildPrompt("I do not want water.", { mode: "full" }).length);
    expect(compact).toContain("NEG_NOT");
  });
  it("flags yes/no questions", () => {
    expect(matchSigns("Do you want food?").map((s) => s.id)).toContain("Q_MARK");
  });
});

describe("translator", () => {
  const good = JSON.stringify({ items: [{ type: "sign", id: "PRON_I" }, { type: "sign", id: "VERB_GO" }, { type: "sign", id: "PLACE_HOME" }], unmapped: [] });
  it("returns a validated result", async () => {
    const r = await createTranslator(fake(good))("I am going home.");
    expect(r.items.length).toBe(3);
    expect(r.attempts).toBe(1);
  });
  it("retries after bad JSON", async () => {
    const r = await createTranslator(fake("not json", "```json\n" + good + "\n```"))("I am going home.");
    expect(r.items.length).toBe(3);
    expect(r.attempts).toBe(2);
  });
  it("waits out a temporary 500 and retries", async () => {
    let calls = 0;
    const flaky: TextModel = {
      generateContent: async () => {
        if (calls++ < 2) throw new Error("[500 ] This model is currently experiencing high demand.");
        return { response: { text: () => good } };
      },
    };
    const r = await createTranslator(flaky, { retryDelayMs: 0 })("I am going home.");
    expect(r.items.length).toBe(3);
    expect(r.attempts).toBe(3);
    expect(r.usedFallback).toBe(false);
  });
  it("switches to the fallback model when the main one keeps failing", async () => {
    const down: TextModel = { generateContent: async () => { throw new Error("[500 ] high demand"); } };
    const r = await createTranslator(down, { retryDelayMs: 0 }, fake(good))("I am going home.");
    expect(r.items.length).toBe(3);
    expect(r.usedFallback).toBe(true);
    expect(r.attempts).toBe(4);
  });
  it("eval reports failures", async () => {
    const rep = await runEval(createTranslator(fake(good)), examples.slice(0, 2));
    expect(rep.total).toBe(2);
    expect(rep.passed).toBe(1);
  });
});
