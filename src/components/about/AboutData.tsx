
import { Hand, Heart, Map, Rocket, Sparkles, type LucideIcon } from "lucide-react";

export type Principle = { icon: LucideIcon; title: string; text: string; tint: string };
export type Step = { n: number; title: string; text: string };
export type Milestone = { icon: LucideIcon; label: string; text: string; tint: string };


export const principles: Principle[] = [
  { icon: Hand, title: "Uyono is a sign-first library", text: "Every lesson starts in Nigerian Sign Language, not as an afterthought.", tint: "bg-violet-100 text-violet-700" },
  { icon: Heart, title: "Built with Deaf people", text: "Replace with your text.", tint: "bg-rose-100 text-rose-700" },
  { icon: Sparkles, title: "Free to learn", text: "Replace with your text.", tint: "bg-amber-100 text-amber-700" },
];

export const steps: Step[] = [
  { n: 1, title: "Pick a subject", text: "Replace with your text." },
  { n: 2, title: "Watch it signed", text: "Replace with your text." },
  { n: 3, title: "Ask the tutor", text: "Replace with your text." },
];

export const roadmap: Milestone[] = [
  { icon: Rocket, label: "Launched", text: "Replace with your text.", tint: "bg-emerald-500" },
  { icon: Map, label: "Building now", text: "Replace with your text.", tint: "bg-violet-600" },
  { icon: Sparkles, label: "Coming next", text: "Replace with your text.", tint: "bg-amber-500" },
];

export const CURRENT_STEP: number = 1; // index in roadmap where "We are here" sits