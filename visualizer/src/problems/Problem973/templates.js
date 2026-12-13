// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sort-by-key method: give every item a numeric score, sort by that score, and keep the first k.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'variation_of', pattern: 'select the k best items by a numeric order instead of a distance' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'score each item with a count, then keep the k highest scores' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'keep only the k best values seen so far with a bounded heap' },
];

const CODE = `def k_closest(points, k):
    ranked = [(x * x + y * y, [x, y]) for x, y in points]
    ranked.sort(key=lambda item: item[0])
    return [point for _, point in ranked[:k]]
`;

export const template = {
  category: 'Sorting',
  pattern: 'Score each item, sort by score, keep the first k',
  templateName: 'score-sort-take-k',
  title: 'K closest points to origin',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Scoring rule', text: 'Replace the squared distance with another measure, such as Manhattan distance or a weighted sum; the sort and the take-k step stay the same.' },
    { name: 'Order direction', text: 'Sort in descending order to keep the largest scores, or break ties by a second key when several items share a score.' },
    { name: 'Output shape', text: 'Return the kept items, only their indices, or the k-th score; the scoring and sorting steps do not change.' },
  ],
  patterns: [
    { name: 'Compare scores, not roots', text: 'Squaring keeps the same order as the true distance, so the square root can be skipped without changing which items are kept.' },
    { name: 'Sort once, slice the prefix', text: 'After sorting, the k best items are exactly the first k entries, so no extra search is needed.' },
    { name: 'Bounded alternative', text: 'When the input is very large or arrives as a stream, a heap of size k can keep the best items without sorting everything.' },
  ],
};
