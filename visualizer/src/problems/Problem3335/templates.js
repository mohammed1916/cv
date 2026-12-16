// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a character count over transformations: track how many letters each character becomes after t steps.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count letters after repeated expansion',
  templateName: 'letter-count-expand',
  title: 'Total characters in string after transformations I',
  similarProblems: [
    { number: 3337, title: 'Total Characters in String After Transformations II', relation: 'variation_of', pattern: 'the same count with a different transform list' },
    { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each step adds the previous counts' },
  ],
  code: `def total_length(s, t):
    MOD = 10**9 + 7
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - ord("a")] += 1
    for _ in range(t):
        new = [0] * 26
        # each letter z becomes "za", so it adds one z and one a
        new[0] = (new[0] + counts[25]) % MOD
        new[1] = (new[1] + counts[25]) % MOD
        for i in range(25):
            new[i + 1] = (new[i + 1] + counts[i]) % MOD
        counts = new
    return sum(counts) % MOD
`,
  commonChanges: [
    { name: 'Rule', text: 'Change the replacement rule; the per-letter count table stays.' },
  ],
  patterns: [
    { name: 'Count by letter', text: 'Track counts per letter instead of the whole string.' },
  ],
};
