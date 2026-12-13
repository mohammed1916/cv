// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search on the answer: search a monotone yes/no predicate over a numeric range, and keep the half that can still contain the first success.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'variation_of', pattern: 'the same search on a capacity, where the check packs items in order into days' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search on the largest allowed sum, with a greedy feasibility check' },
  { number: 69, title: 'Sqrt(x)', relation: 'similar_to', pattern: 'binary search on a numeric answer using a monotone test on the candidate' },
];

const CODE = `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((pile + mid - 1) // mid for pile in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer',
  templateName: 'binary-search-on-answer',
  title: 'Koko eating bananas',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feasibility check', text: 'Replace the hour count with the check the problem asks for; the search loop stays the same as long as the check is monotone in the candidate.' },
    { name: 'Bounds', text: 'Choose lo and hi so the true answer lies inside them: the smallest possible value and a value that is always feasible.' },
    { name: 'Direction', text: 'If larger candidates are easier to satisfy, keep the upper half on success instead; the mirrored update finds the largest feasible value.' },
  ],
  patterns: [
    { name: 'Monotone predicate', text: 'Feasibility must switch from false to true once as the candidate grows, so halving the range never discards the answer.' },
    { name: 'Keep the feasible side', text: 'On success the candidate may be the answer, so hi = mid keeps it; on failure every smaller candidate fails too, so lo = mid + 1 is safe.' },
    { name: 'Stop when one value remains', text: 'The loop runs while lo < hi; when they meet, that single value is the smallest feasible candidate.' },
  ],
};
