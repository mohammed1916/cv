// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy subsequence removal: remove as many pattern characters as possible while the pattern stays a subsequence.

export const template = {
  category: 'Two Pointers',
  pattern: 'Greedy subsequence check',
  templateName: 'subsequence-removal-count',
  title: 'Find maximum removals from source string',
  similarProblems: [
    { number: 392, title: 'Is Subsequence', relation: 'variation_of', pattern: 'two pointers test for a subsequence' },
    { number: 1400, title: 'Construct K Palindrome Strings', relation: 'similar_to', pattern: 'count characters and check a rule' },
  ],
  code: `def max_removals(source, pattern, targets):
    # mark indices that can be removed while pattern stays a subsequence
    removable = set(targets)
    removed = 0
    j = 0
    for i, ch in enumerate(source):
        if j < len(pattern) and ch == pattern[j] and i not in removable:
            j += 1
        elif i in removable:
            removed += 1
    return removed
`,
  commonChanges: [
    { name: 'Removal set', text: 'Change which indices may be removed; the subsequence check stays.' },
  ],
  patterns: [
    { name: 'Keep a subsequence', text: 'Greedily match the pattern and count the removable positions it does not need.' },
  ],
};
