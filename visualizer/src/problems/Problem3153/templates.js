// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each digit position can be handled alone: count the digits in that column and count the pairs whose digits differ there.

const SIMILAR = [
  { number: 2442, title: 'Number of Different Integers in a String', relation: 'similar_to', pattern: 'digit handling in one scan' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'pair counting with a map' },
  { number: 670, title: 'Maximum Swap', relation: 'similar_to', pattern: 'digits by position' },
];

const CODE = `total = 0
for pos in range(digit_count):
    counts = Counter(digit_at(x, pos) for x in nums)
    n = len(nums)
    total += sum(c * (n - c) for c in counts.values())   # pairs that differ at this position
return total
`;

export const template = {
  category: 'Array',
  pattern: 'Count digits per column',
  templateName: 'column-digit-counts',
  title: 'Sum of Digit Differences of All Pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit length', text: 'All numbers share one digit length.' },
    { name: 'Position', text: 'Each column is counted separately.' },
    { name: 'Pair order', text: 'Each pair counts once.' },
  ],
  patterns: [
    { name: 'Column independence', text: 'Each digit position adds its own differences.' },
    { name: 'Count and complement', text: 'Differing pairs are the count times the rest.' },
    { name: 'Linear pass', text: 'Counting avoids comparing all pairs.' },
  ],
};
