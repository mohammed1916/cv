// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy sort method: sort the values from largest to smallest and take a prefix.

const SIMILAR = [
  { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'sort, then take the best values first' },
  { number: 2294, title: 'Partition Array Such That Maximum Difference Is K', relation: 'similar_to', pattern: 'sorted order decides the groups' },
];

const CODE = `def max_total_k_elements(nums, k, mul):
    ordered = sorted(nums, reverse=True)
    total = 0
    for i in range(k):
        total += ordered[i] * (mul ** i)
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort then take a prefix',
  templateName: 'sorted-prefix-greedy',
  title: 'Maximum total sum of k selected elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Multiplier', text: 'Change how the multiplier applies to each pick.' },
    { name: 'Order', text: 'Sort ascending when the smallest values should be taken.' },
    { name: 'Modulus', text: 'Reduce the total modulo the required value.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting puts the best candidates at the front.' },
    { name: 'Prefix choice', text: 'The best k values form a prefix in sorted order.' },
    { name: 'Weighted total', text: 'Each position contributes its value times a weight.' },
  ],
};
