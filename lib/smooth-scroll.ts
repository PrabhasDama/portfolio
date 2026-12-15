/**
 * In-page scrolling that starts on the click's own frame. Native smooth scroll
 * (and Next's router, for /#hash links) can wait or crawl over long distances;
 * this glides any distance in about half a second or less and stops the moment the
 * visitor scrolls themselves. Reduced-motion visitors jump.
 */

let cancel: (() => void) | null = null;

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function glideTo(top: number, onDone?: () => void) {
  cancel?.();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const target = Math.max(0, Math.min(top, max));
  const start = window.scrollY;
  const distance = target - start;

  if (
    Math.abs(distance) < 2 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    window.scrollTo({ top: target, behavior: "instant" });
    onDone?.();
    return;
  }

  // Longer trips take a little longer, but never drag.
  const duration = Math.min(560, 280 + Math.abs(distance) * 0.09);
  const t0 = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    cancel = null;
  };
  cancel = stop;
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);

  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    // "instant" so the CSS scroll-behavior: smooth doesn't animate each frame again.
    window.scrollTo({ top: start + distance * easeInOut(t), behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
    else {
      stop();
      onDone?.();
    }
  };
  frame = requestAnimationFrame(step);
}

/** Glide to an element by id, then hand keyboard focus to it without jumping. */
export function glideToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const offset =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  glideTo(top, () => {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  });
  return true;
}
