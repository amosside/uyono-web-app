
import { Hand, Heart, Map, Rocket, Sparkles, type LucideIcon } from "lucide-react";

export type Principle = { icon: LucideIcon; title: string; text: string; tint: string };
export type Step = { n: number; title: string; text: string };
export type Milestone = { icon: LucideIcon; label: string; text: string; tint: string };


export const principles: Principle[] = [
  { icon: Hand, title: "Uyono is a sign-first library", text: "Every lesson starts in Nigerian Sign Language, not as an afterthought.", tint: "bg-violet-100 text-violet-700" },
  { icon: Heart, title: "Built for Deaf kids", text: "All stored material are translated to Nigerian Sign Language", tint: "bg-rose-100 text-rose-700" },
  { icon: Sparkles, title: "Free to learn", text: "We give 100% free access to all kids wanting to learn", tint: "bg-amber-100 text-amber-700" },
];

export const steps: Step[] = [
  { n: 1, title: "Pick a subject", text: "What's your expertise? What are you comfortable explaining?" },
  { n: 2, title: "Watch it signed", text: "Your explained material converted to Nigerian Sign Language" },
  { n: 3, title: "Ask the tutor", text: "Deaf kids get to interact with out AI tutor in Nigerian Sign Language" },
];

export const roadmap: Milestone[] = [
  { icon: Rocket, label: "Launched", text: "Your Text and Speech Contributions transformed to Nigerian Sign Language .", tint: "bg-emerald-500" },
  { icon: Map, label: "Building now", text: "Our Library Expanded To Cover More Academic Material", tint: "bg-violet-600" },
  { icon: Sparkles, label: "Coming next", text: "Reach 100% coverage of deaf kids in Nigeria.", tint: "bg-amber-500" },
];

export const CURRENT_STEP: number = 1; // index in roadmap where "We are here" sits