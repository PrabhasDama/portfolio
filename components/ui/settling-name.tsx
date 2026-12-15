"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";

/*
 * The hero name. On load each letter starts at an unsettled width and weight
 * and eases into place in a wave, left to right: the page's one orchestrated
 * moment. After that, letters near the pointer widen a little, so the type
 * answers the visitor. Reduced motion shows the settled name and skips both.
 *
 * Start states are a fixed table, not Math.random, so server and client
 * render identical markup.
 */
const START: [number, number][] = [
  [64, 260],
  [121, 880],
  [78, 340],
  [118, 200],
  [66, 900],
  [104, 300],
  [70, 820],
  [123, 420],
  [62, 760],
  [112, 220],
  [86, 900],
  [120, 360],
];

/** Pointer influence radius, in multiples of the font size. */
const REACH = 1.4;

export function SettlingName({ id, lines }: { id?: string; lines: string[] }) {
  const root = useRef<HTMLHeadingElement>(null);
  const centers = useRef<{ el: HTMLElement; x: number; y: number }[]>([]);
  const size = useRef(100);

  const canRespond = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Measure once on entry so widening letters don't move the targets under the pointer.
  const onEnter = () => {
    const el = root.current;
    if (!el || !canRespond()) return;
    size.current = parseFloat(getComputedStyle(el).fontSize) || 100;
    centers.current = [...el.querySelectorAll<HTMLElement>(".name-ch")].map(
      (ch) => {
        const box = ch.getBoundingClientRect();
        return {
          el: ch,
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
        };
      },
    );
  };

  const onMove = (event: PointerEvent<HTMLHeadingElement>) => {
    const reach = size.current * REACH;
    for (const { el, x, y } of centers.current) {
      const d = Math.hypot(event.clientX - x, (event.clientY - y) * 1.6);
      const pull = Math.max(0, 1 - d / reach);
      const eased = pull * pull * (3 - 2 * pull);
      el.style.setProperty("--pull", eased.toFixed(3));
    }
  };

  const onLeave = () => {
    for (const { el } of centers.current) el.style.setProperty("--pull", "0");
    centers.current = [];
  };

  let index = 0;
  return (
    <h1
      id={id}
      ref={root}
      className="name"
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <span className="visually-hidden">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} className="name-line" aria-hidden="true">
          {[...line].map((ch) => {
            const i = index++;
            const [w0, g0] = START[i % START.length];
            const style = {
              "--w0": w0,
              "--g0": g0,
              "--d": `${120 + i * 70}ms`,
            } as CSSProperties;
            return (
              <span key={i} className="name-ch" style={style}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
