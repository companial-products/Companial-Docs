type MarkdownNode = {
  type: string;
  depth?: number;
  children?: MarkdownNode[];
};

export default function normalizeHeadings() {
  return (tree: MarkdownNode) => {
    const headings = (tree.children ?? []).filter(
      node => node.type === 'heading'
    );

    const h1Count = headings.filter(
      node => node.depth === 1
    ).length;

    // Do not modify documents with a valid heading hierarchy.
    if (h1Count <= 1) {
      return;
    }

    let firstH1Found = false;
    let normalize = false;

    for (const heading of headings) {
      if (heading.depth === 1) {
        if (!firstH1Found) {
          firstH1Found = true;
          continue;
        }

        normalize = true;
      }

      if (normalize && heading.depth !== undefined) {
        heading.depth = Math.min(heading.depth + 1, 6);
      }
    }
  };
}