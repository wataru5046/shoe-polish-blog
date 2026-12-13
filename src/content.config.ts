import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  // image() を使うと、frontmatter に書いた画像パスもビルド時に最適化される
  schema: ({ image }) =>
    z.object({
      // 基本情報
      title: z.string(),
      description: z.string().optional(), // 検索結果・SNSに出る説明文（なければ lead を使う）
      lead: z.string().optional(), // ページ上に表示するリード文
      pubDate: z.coerce.date(),
      category: z.enum(["shoes", "items", "repair"]),
      draft: z.boolean().default(false),

      // 画像
      eyecatch: image().optional(), // 一覧カード用（なければ afterImage を使う）
      beforeImage: image().optional(),
      afterImage: image().optional(),
      beforeNote: z.string().optional(),
      afterNote: z.string().optional(),
      // 比較記事などで「Before / After」以外の見出しにしたいとき（例: 商品名）
      beforeLabel: z.string().optional(),
      afterLabel: z.string().optional(),

      // ケアカルテ
      brand: z.string().optional(),
      model: z.string().optional(),
      size: z.string().optional(),
      shop: z.string().optional(),
      price: z.string().optional(), // 例: "12,980円"
      condition: z.string().optional(), // 例: "☆2"
      workTime: z.string().optional(), // 例: "約2時間"

      // 修理記事用（category: repair）
      repairShop: z.string().optional(), // 例: "靴専科"
      repairMenu: z.string().optional(), // 例: "ハーフソール・かかと補修"
      repairPrice: z.string().optional(), // 例: "7,000円（両足）"
      repairDays: z.string().optional(), // 例: "約1週間"
    }),
});

export const collections = { blog };