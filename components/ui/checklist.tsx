"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A list of verifiable facts. The first time it scrolls into view, each item's
 * check mark draws in turn, like a reviewer ticking claims off. It stays
 * ticked afterwards. Without JavaScript or with reduced motion, the checks are
 * simply there.
 */
export function Checklist({ items }: { items: string[] }) {
  const list = useRef<HTMLUListElement>(null);
  // "idle" until hydration, so server-rendered checks are visible without JavaScript.
  const [state, setState] = useState<"idle" | "waiting" | "seen">("idle");

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("seen");
          observer.disconnect();
        } else setState((s) => (s === "idle" ? "waiting" : s));
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={list} className="checks" data-state={state}>
      {items.map((item, i) => (
        <li key={item} style={{ "--i": i } as React.CSSProperties}>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="check">
            <path d="M3 8.5 6.5 12 13 4.5" pathLength={1} />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
