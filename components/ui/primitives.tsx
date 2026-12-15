import type { ReactNode } from "react";
import Link from "next/link";

/**
 * A page section with its title in a sticky left margin. Beside the title runs
 * a margin rule that fills with ink as the section scrolls past (CSS only).
 */
export function Section({
  id,
  title,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      className={`section ${className}`}
      aria-labelledby={headingId}
    >
      <div className="rail">
        <h2 id={headingId} className="rail-title">
          {title}
        </h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

export function OutLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = !href.startsWith("mailto:") && !href.startsWith("/");
  return (
    <a
      href={href}
      className={className}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

/** A quiet link back to the parent listing, shown above inner-page titles. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p className="back-link">
      <Link href={href}>{children}</Link>
    </p>
  );
}
