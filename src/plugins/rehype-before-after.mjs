// src/plugins/rehype-before-after.mjs
// Markdown の画像のうち、alt が「After：」「Before：」で始まるものを
// <span class="ba-item ba-item--after"><img …><span class="ba-label">After</span></span>
// の形に包んで、写真の上にラベルを表示できるようにする。

const LABEL = /^(Before|After)\s*[：:]/i;

export default function rehypeBeforeAfter() {
  return (tree) => walk(tree);
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === "element" && child.tagName === "img") {
      const match = String(child.properties?.alt ?? "").match(LABEL);
      if (match) {
        const kind = match[1].toLowerCase(); // "before" | "after"
        return {
          type: "element",
          tagName: "span",
          properties: { className: ["ba-item", `ba-item--${kind}`] },
          children: [
            child,
            {
              type: "element",
              tagName: "span",
              properties: { className: ["ba-label"], ariaHidden: "true" },
              children: [{ type: "text", value: kind === "after" ? "After" : "Before" }],
            },
          ],
        };
      }
    }
    walk(child);
    return child;
  });
}
