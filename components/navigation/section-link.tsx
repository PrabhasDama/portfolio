"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { glideTo, glideToId } from "@/lib/smooth-scroll";

/**
 * Links to a homepage section (/#work). On the homepage it scrolls straight
 * there, with no router round trip; from any other page it navigates home and
 * lands on the section.
 */
export function SectionLink({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const modified =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;
    if (pathname !== "/" || modified) return;
    if (!glideToId(id)) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <Link href={`/#${id}`} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

/** "Back to top" on any page: glides up without touching the router. */
export function TopLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="#main"
      onClick={(event) => {
        event.preventDefault();
        glideTo(0, () => {
          const main = document.getElementById("main");
          if (!main) return;
          if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
          main.focus({ preventScroll: true });
        });
      }}
    >
      {children}
    </a>
  );
}
