"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { glideTo } from "@/lib/smooth-scroll";

/**
 * Links home, but on the homepage itself it glides back to the top instead of
 * re-navigating, with no router round trip. Reduced-motion visitors jump.
 */
export function HomeLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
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
    event.preventDefault();
    glideTo(0);
    if (window.location.hash)
      window.history.replaceState(window.history.state, "", "/");
  };

  return (
    <Link href="/" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
