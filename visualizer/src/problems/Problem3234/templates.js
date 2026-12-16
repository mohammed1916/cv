// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the counting-with-prefix method: for each start, extend the end and keep the running count of ones.

export const template = {
  category: 'Prefix Sums',
  pattern: 'Count substrings by balance',
  templateName: 'prefix-balance-count',
  title: 'Count substrings with dominant ones',
  similarProblems: [
    { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'variation_of', pattern: 'count pairs of prefix values with a map' },
    { number: 930, title: 'Binary Subarrays With Sum', relation: 'similar_to', pattern: 'count subarrays of a binary array with a fixed sum' },
  ],
  code: `def count_dominant(s):
    n = len(s)
    total = 0
    for i in range(n):
        ones = 0
        for j in range(i, n):
            ones += s[j] == "1"
            length = j - i + 1
            # dominant: ones at least the square of the zeros count
            zeros = length - ones
            if ones >= zeros * zeros:
                total += 1
    return total
`,
  commonChanges: [
    { name: 'Dominance rule', text: 'Change the inequality on ones and zeros; the scan over substrings stays the same.' },
    { name: 'Fast version', text: 'For long strings, bound the zeros count so only short zero runs are tested.' },
  ],
  patterns: [
    { name: 'Substring scan', text: 'Fix the start, extend the end, and keep running counts.' },
  ],
};
