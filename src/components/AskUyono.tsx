"use client";

import { useState } from "react";
import { getModel } from "@/lib/ai";

export default function AskUyono({ lessonText }: { lessonText: string }) {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function simplify() {
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const result = await getModel().generateContent(
        `Explain this in very simple, short sentences for a deaf child. Use concrete visual examples:\n\n${lessonText}`
      );
      setOutput(result.response.text());
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        onClick={simplify}
        disabled={loading}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Thinking..." : "Explain simpler"}
      </button>

      {error && <p className="text-red-400">{error}</p>}
      {output && <p className="text-lg leading-relaxed">{output}</p>}
    </div>
  );
}