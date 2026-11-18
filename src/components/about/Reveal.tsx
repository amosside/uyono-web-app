"use client";

import type { ReactNode } from "react";
import { useInView } from "./Hooks";

export type Direction = "left" | "right" | "up";

const OFFSET: Record<Direction, string> = {
  left: "-translate-x-16",
  right: "translate-x-16",
  up: "translate-y-10",
};

type RevealProps = {
  from?: Direction;
  delay?: number;
  className?: string;
  children: ReactNode;
};

export default function Reveal({ from = "up", delay = 0, className = "", children }: RevealProps) {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "translate-x-0 translate-y-0 opacity-100" : `${OFFSET[from]} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}