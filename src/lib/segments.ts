
export function splitIntoLines(text: string): string[] {
    return text
      .split(/\n+/)
      .flatMap((block) => block.split(/(?<=[.!?])\s+/))
      .map((l) => l.trim())
      .filter(Boolean);
  }