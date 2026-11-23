"use client";

import {useState} from 'react';
import {getNslTranslator} from '../../../lib/ai';
import {examples, signById} from "../../../lib/nsl-translator/nsl/lexicon";
import { matchesExpected, toTokens } from '@/lib/nsl-translator/nsl/compare';
import { answeredHoldout } from '@/lib/nsl-translator/nsl/eval';
import holdoutData from "../../../lib/nsl-translator/nsl/data/holdout.json";
import type { HoldoutEntry, SignItem } from '@/lib/nsl-translator/nsl/types';
import type { TranslateResult } from '@/lib/nsl-translator/nsl/translate';

type Mode = "compact" | "full";
type Row = {n: number; english: string; pass: boolean; expected: string; got: string; source?: string; issues: string[]};

function Chips({ items }: { items: SignItem[] }) {
    if (items.length === 0) return <p className="text-sm text-gray-500">No signs returned.</p>;
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((it, i) => {
          if (it.type === "sign") {
            const s = signById.get(it.id);
            return (
              <span key={i} title={s?.hand} className="rounded-md border border-blue-300 bg-blue-50 px-2 py-1 text-sm text-blue-900">
                <b>{s?.gloss ?? it.id}</b>
                <span className="ml-1 text-xs text-blue-700">{it.id}</span>
                {it.direction && <span className="ml-1 rounded bg-blue-200 px-1 text-xs">{it.direction}</span>}
              </span>
            );
          }
          if (it.type === "fingerspell")
            return (
              <span key={i} className="rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-sm text-amber-900">
                spell: <b>{it.text.split("").join("-")}</b>
              </span>
            );
          return (
            <span key={i} className="rounded-md border border-purple-300 bg-purple-50 px-2 py-1 text-sm text-purple-900">
              ? question marker
            </span>
          );
        })}
      </div>
    );
  }
  
  export default function NslTestPage() {
    const [text, setText] = useState("I am going to school tomorrow.");
    const [mode, setMode] = useState<Mode>("compact");
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState<(TranslateResult & { ms: number }) | null>(null);
    const [error, setError] = useState<string | null>(null);
  
    const [evalName, setEvalName] = useState<string | null>(null);
    const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
    const [rows, setRows] = useState<Row[]>([]);
  
    if (process.env.NODE_ENV !== "development") {
      return <main className="p-6">This test page only runs in development.</main>;
    }
  
    async function run() {
      setBusy(true);
      setError(null);
      try {
        const t0 = performance.now();
        const r = await getNslTranslator()(text, { mode });
        setResult({ ...r, ms: Math.round(performance.now() - t0) });
      } catch (e) {
        setResult(null);
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    }
  
    async function runSet(name: string, cases: { n: number; english: string; items: SignItem[]; altItems?: SignItem[] }[]) {
      setBusy(true);
      setError(null);
      setEvalName(name);
      setRows([]);
      setProgress({ done: 0, total: cases.length });
      const translate = getNslTranslator();
      try {
        for (let i = 0; i < cases.length; i++) {
          const c = cases[i];
          const r = await translate(c.english, { mode });
          const row: Row = {
            n: c.n,
            english: c.english,
            pass: matchesExpected(r.items, c),
            expected: toTokens(c.items).join(" "),
            got: toTokens(r.items).join(" "),
            source: r.source,
            issues: r.issues,
          };
          setRows((prev) => [...prev, row]);
          setProgress({ done: i + 1, total: cases.length });
        }
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    }
  
    const holdout = answeredHoldout(holdoutData as unknown as HoldoutEntry[]).map((h, i) => ({ n: i + 1, ...h })) as {
      n: number; english: string; items: SignItem[];
    }[];
    const passed = rows.filter((r) => r.pass).length;
  
    return (
      <main className="mx-auto max-w-4xl space-y-6 p-6">
        <h1 className="text-2xl font-semibold">Uyono NSL translator test</h1>
  
        <section className="space-y-3 rounded-lg border p-4">
          <textarea
            className="w-full rounded border p-2"
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type an English sentence"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={run} disabled={busy} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
              {busy && !evalName ? "Translating..." : "Translate"}
            </button>
            <label className="text-sm">
              Prompt:{" "}
              <select value={mode} onChange={(e) => setMode(e.target.value as Mode)} className="rounded border p-1">
                <option value="compact">compact (on-device friendly)</option>
                <option value="full">full</option>
              </select>
            </label>
          </div>
  
          {error && <p className="rounded bg-red-50 p-2 text-sm text-red-700">Error: {error}</p>}
  
          {result && (
            <div className="space-y-3">
              <Chips items={result.items} />
              <div className="text-sm text-gray-700">
                Ran: <b>{result.source ?? "unknown"}</b> · attempts: {result.attempts} · {result.ms} ms
              </div>
              {result.unmapped.length > 0 && (
                <p className="text-sm text-orange-700">Unmapped words: {result.unmapped.join(", ")}</p>
              )}
              {result.issues.length > 0 && (
                <ul className="list-disc pl-5 text-sm text-red-700">
                  {result.issues.map((m, i) => (<li key={i}>{m}</li>))}
                </ul>
              )}
              <details className="text-sm">
                <summary className="cursor-pointer text-gray-600">Raw sequence</summary>
                <pre className="mt-2 overflow-x-auto rounded bg-gray-50 p-2">{JSON.stringify(result.items, null, 2)}</pre>
              </details>
            </div>
          )}
        </section>
  
        <section className="space-y-3 rounded-lg border p-4">
          <h2 className="font-medium">Run a test set</h2>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => runSet("41 examples", examples)} disabled={busy} className="rounded border px-3 py-2 disabled:opacity-50">
              Run 41 examples (training data)
            </button>
            <button
              onClick={() => runSet("holdout", holdout)}
              disabled={busy || holdout.length === 0}
              className="rounded border px-3 py-2 disabled:opacity-50"
            >
              Run holdout ({holdout.length} answered)
            </button>
          </div>
          <p className="text-xs text-gray-500">
            The 41 examples are what the bot learns from, so passing them proves little. The holdout set is the real test.
            Add answers to holdout.json after filling the Holdout tab.
          </p>
  
          {progress && (
            <p className="text-sm">
              {evalName}: {progress.done}/{progress.total} · passed {passed}
            </p>
          )}
  
          {rows.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="p-1">#</th><th className="p-1">English</th><th className="p-1">Result</th><th className="p-1">Ran</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.n} className="border-b align-top">
                      <td className="p-1">{r.n}</td>
                      <td className="p-1">{r.english}</td>
                      <td className="p-1">
                        {r.pass ? (
                          <span className="text-green-700">pass</span>
                        ) : (
                          <div className="space-y-1">
                            <span className="text-red-700">fail</span>
                            <div className="font-mono text-xs">expected: {r.expected}</div>
                            <div className="font-mono text-xs">got: {r.got || "(nothing)"}</div>
                            {r.issues.map((m, i) => (<div key={i} className="text-xs text-red-600">{m}</div>))}
                          </div>
                        )}
                      </td>
                      <td className="p-1 text-xs">{r.source ?? "?"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    );
  }