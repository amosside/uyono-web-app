import type { SubjectKey } from "./types";

export type SymbolGroup = {
  label: string;
  items: { char: string; name: string }[];
};

export const symbolsBySubject: Record<SubjectKey, SymbolGroup[]> = {
  maths: [
    {
      label: "Numbers and signs",
      items: [
        { char: "+", name: "plus" },
        { char: "−", name: "minus" },
        { char: "×", name: "times" },
        { char: "÷", name: "divide" },
        { char: "=", name: "equals" },
        { char: "<", name: "less than" },
        { char: ">", name: "greater than" },
        { char: "½", name: "one half" },
        { char: "¼", name: "one quarter" },
        { char: "¾", name: "three quarters" },
        { char: "%", name: "percent" },
        { char: "₦", name: "naira" },
      ],
    },
    {
      label: "Shapes",
      items: [
        { char: "△", name: "triangle" },
        { char: "□", name: "square" },
        { char: "○", name: "circle" },
        { char: "☆", name: "star" },
      ],
    },
  ],
  science: [
    {
      label: "Science",
      items: [
        { char: "°C", name: "degrees Celsius" },
        { char: "→", name: "arrow right" },
        { char: "↑", name: "arrow up" },
        { char: "↓", name: "arrow down" },
        { char: "H₂O", name: "water" },
        { char: "CO₂", name: "carbon dioxide" },
        { char: "O₂", name: "oxygen" },
      ],
    },
  ],
  english: [
    {
      label: "Punctuation",
      items: [
        { char: "?", name: "question mark" },
        { char: "!", name: "exclamation mark" },
        { char: ",", name: "comma" },
        { char: ".", name: "full stop" },
        { char: ":", name: "colon" },
        { char: "“", name: "open quote" },
        { char: "”", name: "close quote" },
      ],
    },
  ],
  world: [
    {
      label: "Places and money",
      items: [
        { char: "₦", name: "naira" },
        { char: "°C", name: "degrees Celsius" },
        { char: "→", name: "arrow right" },
      ],
    },
  ],
};