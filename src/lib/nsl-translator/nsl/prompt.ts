import { examples, signs } from "./lexicon";
import type { ExampleEntry, SignEntry } from "./types";

export const GRAMMAR_RULES = `You translate English into an ordered sequence of Nigerian Sign Language (NSL) sign IDs for the Uyono app.
Only use sign IDs from the lexicon. Never invent an ID. Output JSON only: {"items":[...],"unmapped":[...]}.

Grammar rules (from a Nigerian Sign Language educator):
1. Drop "am/is/are/be", articles (a, an, the) and "to" before places.
2. Question words (WHAT, WHERE, WHO) go LAST. "How are you?" is just Q_HOW. "I am fine" is just ADJ_FINE.
3. Yes/no questions: sign the statement, then add {"type":"marker","kind":"question"} as the last item.
4. Time words (TODAY, TOMORROW, YESTERDAY, NOW) go LAST. Past tense is shown only by the time word. There is no past marker.
5. NOT goes before the verb it negates. An answer "no" is ANS_NO, placed first. "yes" is ANS_YES, placed first.
6. VERB_WANT may come before or after its object. Both orders are correct; follow the closest example.
7. PRON_I and PRON_ME are interchangeable for "I" and "me". PRON_YOU also means "your". PRON_HE means he/him/his. PRON_SHE means she/her. POSS_MY means "my".
8. "at <place>" becomes LOC_THERE followed by the place.
9. Plural is shown by a number sign before the singular noun. No separate plural sign.
10. Directional verbs (VERB_HELP, VERB_TEACH) need "direction": "to_self" when the receiver is the signer ("help me", "teach me"), otherwise "to_other". With "to_self", leave out the pronoun ("Please help me" = PLEASE, VERB_HELP to_self).
11. Greetings: ADJ_GOOD followed by the time of day.
12. Names are fingerspelled: {"type":"fingerspell","text":"ADA"} using capital letters A-Z only. One item per name.
13. Use compound IDs (NOUN_BROTHER, NOUN_SISTER, NOUN_TEACHER) as they are. Never split them.
14. If an English word has no sign in the lexicon, do NOT guess. Add the word to "unmapped". Only fingerspell names.`;

const isWordish = (w: string) => /^[a-z0-9' ]+$/i.test(w);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Signs whose English words appear in the text (simple inflection tolerant match). */
export function matchSigns(text: string): SignEntry[] {
  const lower = ` ${text.toLowerCase().replace(/[^a-z0-9' ]+/g, " ")} `;
  const asked = /\?/.test(text) || /^\s*(do|does|can|could|will|would|is|are|am)\b/i.test(text);
  return signs.filter((s) => {
    if (s.id === "Q_MARK") return asked;
    return s.english.some((w) => {
      if (!isWordish(w)) return false;
      return new RegExp(`\\s${esc(w.toLowerCase())}(s|es|ed|ing)?\\s`).test(lower);
    });
  });
}

function tokens(text: string): Set<string> {
  return new Set(text.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean));
}

function pickExamples(text: string, matchedIds: Set<string>, max: number): ExampleEntry[] {
  const t = tokens(text);
  const asked = /\?/.test(text);
  return examples
    .map((e) => {
      const idHits = e.items.filter((i) => i.type === "sign" && matchedIds.has(i.id)).length;
      const wordHits = [...tokens(e.english)].filter((w) => t.has(w)).length;
      const qMatch = e.items.some((i) => i.type === "marker") === asked ? 0.5 : 0;
      return { e, score: idHits * 2 + wordHits + qMatch };
    })
    .sort((a, b) => b.score - a.score || a.e.n - b.e.n)
    .slice(0, max)
    .map((x) => x.e);
}

function lexiconLine(s: SignEntry): string {
  const extra = [
    s.directional ? "directional" : "",
    s.components.length ? `= ${s.components.join(" + ")}` : "",
  ].filter(Boolean);
  return `${s.id} = ${s.english.join(", ")}${extra.length ? ` [${extra.join("; ")}]` : ""}`;
}

export interface PromptOptions {
  /** "full": whole lexicon and all examples. "compact": only relevant entries and the closest examples (smaller, for on-device). */
  mode?: "full" | "compact";
  maxExamples?: number;
}

export function buildPrompt(english: string, opts: PromptOptions = {}): string {
  const mode = opts.mode ?? "full";
  let lex: SignEntry[];
  let ex: ExampleEntry[];

  if (mode === "full") {
    lex = signs;
    ex = examples;
  } else {
    const matched = matchSigns(english);
    const matchedIds = new Set(matched.map((s) => s.id));
    ex = pickExamples(english, matchedIds, opts.maxExamples ?? 8);
    const ids = new Set(matchedIds);
    for (const e of ex) for (const i of e.items) if (i.type === "sign") ids.add(i.id);
    lex = signs.filter((s) => ids.has(s.id));
  }

  const exampleBlock = ex
    .map((e) => `Input: ${JSON.stringify(e.english)}\nOutput: ${JSON.stringify({ items: e.items, unmapped: [] })}`)
    .join("\n\n");

  return [
    GRAMMAR_RULES,
    `Lexicon (ID = English words):\n${lex.map(lexiconLine).join("\n")}`,
    `Examples:\n${exampleBlock}`,
    `Now translate this. Output JSON only.\nInput: ${JSON.stringify(english)}\nOutput:`,
  ].join("\n\n");
}
