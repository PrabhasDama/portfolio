import { PageTransition } from "@/components/ui/page-transition";
import { ArticleList, WritingEmptyState } from "@/components/blog/article-list";
import { Footer } from "@/components/sections/footer";
import type { Article } from "@/lib/articles";
import { BackLink } from "@/components/ui/primitives";

export function BlogIndex({ articles }: { articles: Article[] }) {
  return (
    <PageTransition>
      <main id="main" className="page">
        <header className="page-header">
          <BackLink href="/">Home</BackLink>
          <h1>Notes from building things</h1>
          <p className="page-lede">
            Mostly about CalTrack for now: how it’s built and why it ended up that
            way.
          </p>
        </header>
        <section className="page-body" aria-label="Articles">
          {articles.length ? (
            <ArticleList articles={articles} />
          ) : (
            <WritingEmptyState />
          )}
        </section>
        <Footer />
      </main>
    </PageTransition>
  );
}
