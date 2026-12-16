// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy pairing: sort both lists and multiply the largest values with the largest values.

export const template = {
  category: 'Greedy',
  pattern: 'Pair sorted values for a maximum sum',
  templateName: 'sorted-pair-score',
  title: 'Maximum multiplication score',
  similarProblems: [
    { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'pick the two largest values after sorting' },
    { number: 1749, title: 'Maximum Absolute Sum of Any Subarray', relation: 'similar_to', pattern: 'sorted extremes decide the best sum' },
  ],
  code: `def max_multiplication_score(a, b):
    # the rearrangement inequality: pair sorted values in the same order
    a_sorted = sorted(a)
    b_sorted = sorted(b)
    return sum(x * y for x, y in zip(a_sorted, b_sorted))
`,
  commonChanges: [
    { name: 'Sign rule', text: 'If negatives pair differently, sort by absolute value before pairing.' },
  ],
  patterns: [
    { name: 'Sorted pairing', text: 'Matching sorted lists gives the largest sum of products.' },
  ],
};
