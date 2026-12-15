import Link from "next/link";
import { formatArticleDate, type Article } from "@/lib/articles";

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ol className="article-rows">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link href={`/blog/${article.slug}/`}>
            <time className="row-date" dateTime={article.date}>
              {formatArticleDate(article.date)}
            </time>
            <span className="row-title">{article.title}</span>
            <span className="row-desc">
              {article.description}
              {article.status === "draft" && (
                <em className="draft-label"> Draft, only visible locally.</em>
              )}
            </span>
            <span className="row-time">{article.readingMinutes} min read</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function WritingEmptyState() {
  return (
    <p className="empty">
      Nothing published yet. The first post will cover how CalTrack is built.
    </p>
  );
}
