// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running prefix pass: each prefix score adds the element and the running maximum.

const CODE = `def prefix_scores(nums):
    result = []
    total = 0
    best = 0
    for x in nums:
        best = max(best, x)            # the largest value so far in this prefix
        total += x + best              # conversion adds the prefix maximum
        result.append(total)
    return result
`;

const SIMILAR = [
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'running total over prefixes' },
  { number: 238, title: 'Product of Array Except Self', relation: 'general_pattern', pattern: 'prefix pass that builds every answer' },
];

export const template = {
  category: 'Prefix Sums',
  pattern: 'Running maximum and total',
  templateName: 'running-max-prefix',
  title: 'Find the score of all prefixes of an array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change what each prefix adds to the running total.' },
    { name: 'Output', text: 'Return only the final total when prefixes are not needed.' },
  ],
  patterns: [
    { name: 'Running state', text: 'Carry the maximum and the total forward with each element.' },
    { name: 'One pass', text: 'Each prefix score is written as soon as its element is seen.' },
  ],
};
