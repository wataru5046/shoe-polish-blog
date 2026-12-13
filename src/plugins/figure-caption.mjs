// src/plugins/figure-caption.mjs
// Markdown（Sätteri）の hast プラグイン。
// タイトル付きの画像を1枚だけ置いた段落を <figure> に変換する。
//   ![代替テキスト](./photo.jpg "キャプション")
//   → <figure><img …><figcaption>キャプション</figcaption></figure>

export const figureCaption = {
  name: "figure-caption",
  element: {
    filter: ["p"],
    visit(node, ctx) {
      const items = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
      const [img] = items;
      if (items.length !== 1 || img.type !== "element" || img.tagName !== "img") return;
      const caption = img.properties?.title;
      if (!caption) return;

      // title はホバー時のツールチップと重複するので外す
      const { title, ...properties } = img.properties;
      ctx.replaceNode(node, {
        type: "element",
        tagName: "figure",
        properties: {},
        children: [
          { ...img, properties },
          {
            type: "element",
            tagName: "figcaption",
            properties: {},
            children: [{ type: "text", value: String(caption) }],
          },
        ],
      });
    },
  },
};
