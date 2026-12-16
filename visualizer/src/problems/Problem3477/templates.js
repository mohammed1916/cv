import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "fruits-into-baskets-ii",
  title: "Fruits Into Baskets II",
  similarProblems: [
    { number: 3479, title: 'Fruits Into Baskets III', relation: 'similar_to', pattern: 'same fit with a large input' },
    { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'match each item to a container that fits' },
  ],
  code: python,
  commonChanges: [
    { name: 'Large input', text: 'A segment tree over capacities finds the leftmost large enough basket in O(log n).' },
    { name: 'Smallest fit', text: 'To pick the tightest basket instead of the leftmost, use a sorted set.' },
    { name: 'Reuse', text: 'If baskets could hold several fruits, subtract capacity instead of marking used.' },
  ],
  patterns: [{ name: "Fruits Into Baskets II", text: "Place each fruit into the leftmost unused basket that is large enough, and count the fruits that find none." }],
};
