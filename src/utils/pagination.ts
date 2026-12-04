export type PageItem = number | "start-ellipsis" | "end-ellipsis";

/**
 * Builds the visible page items: the first and last page and `current ± siblings`,
 * with an ellipsis for every gap. A gap that hides only one page shows that page instead.
 * Pass `Infinity` as `siblings` to get every page.
 */
export const getPageItems = (current: number, total: number, siblings: number): PageItem[] => {
  if (total < 1) return [];

  const pages = new Set<number>([1, total]);
  for (let page = Math.max(1, current - siblings); page <= Math.min(total, current + siblings); page++) {
    pages.add(page);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageItem[] = [];

  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined) {
      const gap = page - previous - 1;
      if (gap === 1) {
        items.push(previous + 1);
      } else if (gap > 1) {
        items.push(page <= current ? "start-ellipsis" : "end-ellipsis");
      }
    }
    items.push(page);
  });

  return items;
};
