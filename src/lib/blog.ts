// src/lib/blog.ts — microcms.ts の代わり
import { getCollection, type CollectionEntry } from "astro:content";

/** コンポーネントに渡す記事データ（id + frontmatter） */
export type Blog = { id: string } & CollectionEntry<"blog">["data"];

/** 公開済みの記事を新しい順に取得（category を指定すると絞り込み） */
export async function getPosts(options: { category?: Blog["category"]; limit?: number } = {}) {
  const { category, limit } = options;
  const posts = await getCollection(
    "blog",
    ({ data }) => !data.draft && (!category || data.category === category),
  );
  const sorted = posts
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((post): Blog => ({ id: post.id, ...post.data }));
  return limit ? sorted.slice(0, limit) : sorted;
}

const CATEGORY_LABELS: Record<Blog["category"], string> = {
  shoes: "靴のレビュー",
  items: "ケア用品レビュー",
  repair: "靴の修理",
};

export const categoryLabel = (blog: Blog) => CATEGORY_LABELS[blog.category];

/** 2026-11-16 → 2026.11.16 */
export const formatDate = (date: Date) =>
  date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tokyo",
  }).replaceAll("/", ".");