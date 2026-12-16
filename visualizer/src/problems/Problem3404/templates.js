// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a subsequence DP: count subsequences that form the special pattern, extending a table of counts by value.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count subsequences by pattern state',
  templateName: 'subsequence-pattern-dp',
  title: 'Count special subsequences',
  similarProblems: [
    { number: 115, title: 'Distinct Subsequences', relation: 'similar_to', pattern: 'count subsequences that match a target' },
    { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a DP over positions in two sequences' },
  ],
  code: `def count_special(nums):
    MOD = 10**9 + 7
    # ways[v] = number of subsequences ending with value v that match the pattern so far
    ways = {}
    total = 0
    for x in nums:
        added = 1 if x == 0 else ways.get(x - 1, 0)
        ways[x] = (ways.get(x, 0) + added) % MOD
        total = (total + added) % MOD
    return total
`,
  commonChanges: [
    { name: 'Pattern', text: 'Change the value rule for extending a subsequence; the table by value stays.' },
  ],
  patterns: [
    { name: 'Table by last value', text: 'Keep counts keyed by the last value to extend subsequences in one pass.' },
  ],
};
