export type Block = { kind: "text" | "role" | "quote"; text: string; newPage?: boolean };

const length = (blocks: Block[]) => blocks.reduce((n, b) => n + b.text.length, 0);

/**
 * Splits text into pages that fit `flow` exactly as it is on screen now.
 * Pages end at a paragraph, or at a sentence when that would leave a page mostly empty. No text is dropped.
 */
export function paginate(flow: HTMLElement, blocks: Block[], html: (b: Block) => string): Block[][] {
  const fits = (bs: Block[]) => {
    flow.innerHTML = bs.map(html).join("");
    return flow.scrollHeight <= flow.clientHeight + 1 && flow.scrollWidth <= flow.clientWidth + 1;
  };
  const pages: Block[][] = [[]];
  const queue = [...blocks];
  while (queue.length) {
    const block = queue.shift()!;
    let current = pages.at(-1)!;
    if (block.newPage && current.length) pages.push((current = []));
    if (fits([...current, block])) { current.push(block); continue; }

    const sentences = block.text.split(/(?<=[.?!])\s+/);
    let k = sentences.length - 1;
    while (k > 0 && !fits([...current, { ...block, text: sentences.slice(0, k).join(" ") }])) k--;
    const head = sentences.slice(0, k).join(" ");
    const mostlyEmpty = length(current) < 0.6 * (length(current) + head.length);

    if (k > 0 && (!current.length || mostlyEmpty)) {
      current.push({ ...block, text: head });
      queue.unshift({ ...block, newPage: false, text: sentences.slice(k).join(" ") });
      pages.push([]);
    } else if (current.length) {
      queue.unshift(block);
      pages.push([]);
    } else current.push(block); // one sentence taller than the screen: the box itself scrolls
  }
  return pages.filter((p) => p.length);
}
