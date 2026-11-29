// محتوى تجريبي أو مسودات اتكتبت أثناء التطوير — المفروض متظهرش للزوار.
// المقالات دي لازم تتنشر من لوحة الأدمن (is_published = false) عشان تختفي من الداتابيز نفسها.
const HIDDEN_ARTICLE_SLUGS = ["anaa", "anaav"];

const PLACEHOLDER_TITLE_PATTERNS = [
  /\b(test|testing|dummy|lorem)\b/i,
  /^(تجربة|تجريبي|اختبار)/,
];

type ArticleLike = { slug?: string | null; title?: string | null };

export function isHiddenArticle(article: ArticleLike): boolean {
  const slug = (article.slug || "").trim().toLowerCase();
  if (slug && HIDDEN_ARTICLE_SLUGS.includes(slug)) return true;

  const title = (article.title || "").trim();
  return PLACEHOLDER_TITLE_PATTERNS.some((pattern) => pattern.test(title));
}

export function visibleArticles<T extends ArticleLike>(articles: T[] | null | undefined): T[] {
  return (articles || []).filter((article) => !isHiddenArticle(article));
}
