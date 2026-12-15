"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type ReaderArticle = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  readingMinutes: number;
  draft: boolean;
  html: string;
};

/**
 * The homepage's writing list. Selecting an article unfolds it in place, so
 * reading never leaves the page. Each article still has its own page at
 * /blog/<slug>/ for sharing, and /#post-<slug> opens it here directly.
 */
export function ArticleReader({ articles }: { articles: ReaderArticle[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const rows = useRef<Record<string, HTMLLIElement | null>>({});

  // A shared /#post-<slug> link arrives with that article already open.
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.replace(/^#post-/, "");
      if (articles.some((a) => a.slug === slug)) setOpen(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [articles]);

  const toggle = (slug: string) => {
    const closing = open === slug;
    setOpen(closing ? null : slug);
    window.history.replaceState(
      window.history.state,
      "",
      closing ? "/#writing" : `/#post-${slug}`,
    );
    // Closing a long article could leave the reader far below its title: bring the row back.
    if (closing) {
      const row = rows.current[slug];
      if (row && row.getBoundingClientRect().top < 0)
        row.scrollIntoView({ block: "start" });
    }
  };

  return (
    <ol className="article-rows">
      {articles.map((article) => {
        const isOpen = open === article.slug;
        const panelId = `post-panel-${article.slug}`;
        return (
          <li
            key={article.slug}
            id={`post-${article.slug}`}
            ref={(el) => {
              rows.current[article.slug] = el;
            }}
            className="reader-row"
            data-open={isOpen || undefined}
          >
            <button
              type="button"
              className="article-row"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(article.slug)}
            >
              <time className="row-date" dateTime={article.date}>
                {article.dateLabel}
              </time>
              <span className="row-title">{article.title}</span>
              <span className="row-desc">
                {article.description}
                {article.draft && (
                  <em className="draft-label"> Draft, only visible locally.</em>
                )}
              </span>
              <span className="row-time">
                <span className="row-time-text">
                  {isOpen ? "Close" : `${article.readingMinutes} min read`}
                </span>
                <svg viewBox="0 0 12 12" aria-hidden="true" className="row-chevron">
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </span>
            </button>
            <div
              id={panelId}
              className="reader-panel"
              role="region"
              aria-label={article.title}
              inert={!isOpen}
            >
              <div className="reader-clip">
                <div className="reader-inner">
                  <div
                    className="prose"
                    dangerouslySetInnerHTML={{ __html: article.html }}
                  />
                  <p className="reader-end">
                    <button
                      type="button"
                      className="reader-close"
                      onClick={() => toggle(article.slug)}
                    >
                      Close article
                    </button>
                    <Link href={`/blog/${article.slug}/`}>Open on its own page</Link>
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
