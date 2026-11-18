export function segmentDuration(text: string) {
    const words = text.trim().split(/\s+/).length;
    return Math.max(2500, words * 600);
  }