import { Section } from "@/components/ui/primitives";
import { WritingEmptyState } from "@/components/blog/article-list";
import {
  ArticleReader,
  type ReaderArticle,
} from "@/components/blog/article-reader";
import { formatArticleDate, getArticles, renderArticle } from "@/lib/articles";

/** Articles open in place on the homepage; nothing here navigates away. */
export function Writing() {
  const articles: ReaderArticle[] = getArticles().map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    date: article.date,
    dateLabel: formatArticleDate(article.date),
    readingMinutes: article.readingMinutes,
    draft: article.status === "draft",
    html: renderArticle(article.content),
  }));
  return (
    <Section id="writing" title="Writing">
      {articles.length ? (
        <ArticleReader articles={articles} />
      ) : (
        <WritingEmptyState />
      )}
    </Section>
  );
}
