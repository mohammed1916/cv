// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template applies a tiered rule to each value: a different per-unit rate for each band of the input.

const SIMILAR = [
  { number: 1716, title: 'Calculate Money in Leetcode Bank', relation: 'similar_to', pattern: 'a schedule of amounts by tier' },
  { number: 1822, title: 'Sign of the Product of an Array', relation: 'similar_to', pattern: 'classify each value by a simple rule, then combine' },
];

const CODE = `def total_late_fee(days_late, flat=1):
    total = 0
    for d in days_late:
        if d <= 1:
            total += flat                # one day: the flat fee
        elif d <= 5:
            total += 2 * d               # up to five days: double the days
        else:
            total += 3 * d               # beyond five days: triple the days
    return total
`;

export const template = {
  category: 'Simulation',
  pattern: 'Tiered rule per item',
  templateName: 'tiered-rate-sum',
  title: 'Library late fee calculator',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tier edges', text: 'Move the tier boundaries when the day counts change.' },
    { name: 'Rates', text: 'Change the rate in each tier; the branch structure stays the same.' },
  ],
  patterns: [
    { name: 'Band by band', text: 'Each item falls into exactly one tier, so the branches do not overlap.' },
    { name: 'Sum the charges', text: 'The total is the sum of the per-item charges.' },
  ],
};
