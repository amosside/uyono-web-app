import { symbolsBySubject } from "@/lib/symbols";
import type { SubjectKey } from "@/lib/types";

export default function SymbolPalette({
  subject,
  onInsert,
}: {
  subject: SubjectKey;
  onInsert: (char: string) => void;
}) {
  const groups = symbolsBySubject[subject];

  return (
    <div className="space-y-3 rounded-2xl bg-violet-50 p-4">
      <p className="text-sm font-bold text-slate-700">Symbols: click to add</p>
      {groups.map((g) => (
        <div key={g.label}>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-violet-600">{g.label}</p>
          <div className="flex flex-wrap gap-2">
            {g.items.map((s) => (
              <button
                key={s.char + s.name}
                type="button"
                aria-label={`Insert ${s.name}`}
                title={s.name}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onInsert(s.char)}
                className="min-w-11 rounded-xl bg-white px-3 py-2 text-lg font-bold text-violet-700 shadow-sm ring-1 ring-violet-100 transition hover:bg-violet-600 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-600"
              >
                {s.char}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}