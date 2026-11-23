export type Direction = "to_self" | "to_other";

export interface SignEntry {
  id: string;
  gloss: string;
  type: string;
  english: string[];
  hand: string;
  nonManual: string;
  notes: string;
  directional: boolean;
  components: string[];
  /** IDs that mean the same thing (e.g. PRON_I and PRON_ME). */
  equivalentTo?: string[];
  sourceSentence: number;
  status: string;
  clip: string | null;
}

export type SignItem =
  | { type: "sign"; id: string; direction?: Direction }
  | { type: "fingerspell"; text: string }
  | { type: "marker"; kind: "question" };

export interface Translation {
  items: SignItem[];
  /** English words the lexicon has no sign for. Review these and grow the lexicon. */
  unmapped: string[];
}

export interface ExampleEntry {
  n: number;
  english: string;
  gloss: string;
  items: SignItem[];
  /** Another correct sequence (e.g. WANT before or after the object). */
  altItems?: SignItem[];
}

export interface HoldoutEntry {
  n: number;
  english: string;
  items: SignItem[] | null;
}
