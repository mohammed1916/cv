// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit-level count: count numbers up to n whose digit steps keep them reducible to one digit.

export const template = {
  category: 'Math',
  pattern: 'Count by digit reduction',
  templateName: 'digit-reduction-count',
  title: 'Count K-reducible numbers less than N',
  similarProblems: [
    { number: 3347, title: 'Maximum Frequency of an Element After Performing Operations II', relation: 'similar_to', pattern: 'count values that fit a rule' },
    { number: 2264, title: 'Largest 3-Same-Digit Number in String', relation: 'similar_to', pattern: 'scan digits for a pattern' },
  ],
  code: `def count_k_reducible(n, k):
    # a number is k-reducible when repeated bit counts drop it to 1
    def steps(x):
        count = 0
        while x > 1:
            x = bin(x).count("1")
            count += 1
        return count
    return sum(1 for x in range(1, n) if steps(x) <= k)
`,
  commonChanges: [
    { name: 'Bound', text: 'For a large n, count by digit DP instead of checking each value.' },
  ],
  patterns: [
    { name: 'Step count', text: 'Repeated reduction gives a small step count per value.' },
  ],
};
