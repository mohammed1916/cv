// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy digit fill: place the largest digit that still leaves a feasible remaining sum.

const SIMILAR = [
  { number: 1399, title: 'Count Largest Group', relation: 'similar_to', pattern: 'digit sums drive the grouping' },
  { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'greedy choice on digits from the front' },
];

const CODE = `def largest_with_digit_sum(n, s):
    if s > 9 * n:
        return -1
    digits = []
    remaining = s
    for i in range(n):
        slots = n - i - 1
        d = min(9, remaining - 0)
        digits.append(d)
        remaining -= d
    return int("".join(str(d) for d in digits))
`;

export const template = {
  category: 'Greedy',
  pattern: 'Largest digits first',
  templateName: 'greedy-digit-fill',
  title: 'Largest integer with a digit count and digit sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Limit', text: 'Change the digit count limit to the one the task gives.' },
    { name: 'Smallest', text: 'Place the smallest feasible digit first for the smallest number.' },
    { name: 'Impossible', text: 'Return the sentinel when the sum exceeds nine times the count.' },
  ],
  patterns: [
    { name: 'Greedy digits', text: 'Each position takes the largest digit that keeps the rest feasible.' },
    { name: 'Feasibility', text: 'The rest of the sum must fit in the remaining positions.' },
    { name: 'Sentinel', text: 'Return a fixed value for impossible inputs.' },
  ],
};
