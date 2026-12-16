// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a palindrome check on prefix and suffix pieces, counted for each split point.

export const template = {
  category: 'Strings',
  pattern: 'Count splits with palindrome halves',
  templateName: 'palindrome-split-count',
  title: 'Count beautiful splits in an array',
  similarProblems: [
    { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindrome checks around a centre' },
    { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'split a sequence into palindromic pieces' },
  ],
  code: `def count_beautiful_splits(nums):
    n = len(nums)
    def is_prefix(a, b):
        # the first list is a prefix of the second list
        return len(a) <= len(b) and b[:len(a)] == a
    total = 0
    for i in range(1, n):
        for j in range(i + 1, n):
            first = nums[:i]
            second = nums[i:j]
            if is_prefix(first, nums[i:]) or is_prefix(second, nums[j:]):
                total += 1
    return total
`,
  commonChanges: [
    { name: 'Split rule', text: 'Change the prefix test to match the split rule; the pair loop stays.' },
  ],
  patterns: [
    { name: 'Split points', text: 'Each split point gives two pieces to test, so count the valid pairs.' },
  ],
};
