"use client";

import { useEffect, useRef } from "react";
import { register } from "@/lib/object-motion";

export const objects = ["poro-1.webp", "vinyl.svg", "poro-2.webp", "braum.webp", "poro-3.webp"] as const;

// A picture with darker copies behind it, so it shows thickness when it turns.
export function SpinObject({ of }: { of: (typeof objects)[number] }) {
  const root = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  useEffect(() => (root.current && inner.current ? register(root.current, inner.current) : undefined), []);
  const src = `/objects/${of}`;
  return (
    <span ref={root} className="spin-obj" aria-hidden>
      <span ref={inner} className="spin-inner">
        {/* eslint-disable @next/next/no-img-element -- small files, already the size they are drawn at */}
        {[4, 3, 2, 1].map((i) => (
          <img key={i} src={src} alt="" className="spin-edge" style={{ "--i": i } as React.CSSProperties} />
        ))}
        <img src={src} alt="" />
        {/* eslint-enable @next/next/no-img-element */}
      </span>
    </span>
  );
}
