// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is halving: a comparison that rules out half of the window keeps the search to log n steps.

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'compare the middle with the target and discard the half that cannot hold it' },
  { number: 278, title: 'First Bad Version', relation: 'similar_to', pattern: 'a yes-or-no oracle on each index, so the window halves on every answer' },
  { number: 1095, title: 'Find in Mountain Array', relation: 'similar_to', pattern: 'pick the half from a comparison of neighbouring values, then search inside it' },
];

const CODE = `def find_index(array, comparator):
    lo, hi = 0, len(array) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        left = comparator(lo, mid)
        if left:
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Halve the window with an oracle',
  templateName: 'oracle-halving',
  title: 'Find the one large element with a comparison oracle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Odd length', text: 'When the window has an odd count, the middle element is left out of both halves, and the comparison still decides which half holds the answer.' },
    { name: 'Oracle cost', text: 'If each comparison is expensive, the number of calls is the cost; halving keeps it logarithmic.' },
    { name: 'Value range', text: 'With values from a known range, the window can be split by value instead of by position.' },
  ],
  patterns: [
    { name: 'Compare equal halves', text: 'Two halves of the same length share a base value, so only the half with the large element sums higher.' },
    { name: 'Discard, do not revisit', text: 'After a comparison, the half that cannot hold the answer is dropped and never looked at again.' },
    { name: 'Stop at one candidate', text: 'The loop ends when the window holds a single index, which is the answer.' },
  ],
};
