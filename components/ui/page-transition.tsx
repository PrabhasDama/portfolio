import { ViewTransition, type ReactNode } from "react";

/**
 * Cross-fades page content on route changes (the header stays put). Wraps each
 * page rather than the layout: layouts persist across navigations, so enter
 * and exit would never fire there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
