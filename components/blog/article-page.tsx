import { PageTransition } from "@/components/ui/page-transition";
import { Footer } from "@/components/sections/footer";
import { BackLink } from "@/components/ui/primitives";
import { profile } from "@/data/profile";
import {
  formatArticleDate,
  renderArticle,
  type Article,
} from "@/lib/articles";

export function ArticlePage({ article }: { article: Article }) {
  return (
    <PageTransition>
      <main id="main" className="page">
        <article className="article">
          <header className="page-header">
            {article.status === "draft" && (
              <p className="draft-label">
                Draft preview, only visible in local development
              </p>
            )}
            <BackLink href="/blog/">All writing</BackLink>
            <h1>{article.title}</h1>
            <p className="page-lede">{article.description}</p>
          </header>
          <div className="article-layout">
            <aside className="article-meta" aria-label="About this article">
              <p>
                By {profile.name}
                <br />
                <time dateTime={article.date}>
                  {formatArticleDate(article.date)}
                </time>
                <br />
                {article.readingMinutes} min read
              </p>
              {article.tags.length > 0 && (
                <ul className="tag-list" aria-label="Topics">
                  {article.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
            </aside>
            <div>
              <div
                className="prose"
                dangerouslySetInnerHTML={{
                  __html: renderArticle(article.content),
                }}
              />
              <p className="article-end">
                Thanks for reading. If you have a question or spot a mistake,{" "}
                <a href={`mailto:${profile.links.email}`}>email me</a>.
              </p>
            </div>
          </div>
        </article>
        <Footer />
      </main>
    </PageTransition>
  );
}
