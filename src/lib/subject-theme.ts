import { Calculator, FlaskConical, BookOpen, Globe, type LucideIcon } from "lucide-react";
import type { SubjectKey } from "./types";

export const themes: Record<SubjectKey, { icon: LucideIcon; tile: string; chip: string }> = {
  maths: { icon: Calculator, tile: "bg-rose-100 text-rose-700 hover:bg-rose-200", chip: "bg-rose-100 text-rose-700" },
  science: { icon: FlaskConical, tile: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200", chip: "bg-emerald-100 text-emerald-700" },
  english: { icon: BookOpen, tile: "bg-sky-100 text-sky-700 hover:bg-sky-200", chip: "bg-sky-100 text-sky-700" },
  world: { icon: Globe, tile: "bg-amber-100 text-amber-700 hover:bg-amber-200", chip: "bg-amber-100 text-amber-700" },
};