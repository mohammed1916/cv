// Reusable template for "expand around every centre" problems over a list of positive numbers.
// Similar-problem entries come from memory of the problem titles and were not checked against the
// local statement index; treat each one as unverified until it is confirmed.

const code = `def best_palindromic_sum(nums):
    if not nums:
        return None
    n = len(nums)
    pre = [0]
    for v in nums:
        pre.append(pre[-1] + v)
    best = None
    for c in range(2 * n - 1):
        l = c // 2
        r = l + c % 2
        while l >= 0 and r < n and nums[l] == nums[r]:
            total = pre[r + 1] - pre[l]
            if best is None or total > best:
                best = total
            l -= 1
            r += 1
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Expand around centres',
  templateName: 'expand-around-centre',
  title: 'Expand around centres',
  similarProblems: [
    { number: 5, title: 'Longest Palindromic Substring', relation: 'variation_of', pattern: 'Expand around each centre and keep the longest span.' },
    { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'Expand around each centre and count every palindrome found.' },
    { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'Interval DP rather than centre expansion; a useful contrast with the Manacher and interval-table alternatives.' },
    { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'Reuse the palindrome test from the same centre-by-centre expansion while backtracking over cut points.' },
  ],
  code,
  commonChanges: [
    { name: 'What is stored', text: 'Replace the running best sum with a count, a longest span, or a list of spans, depending on what the question asks for.' },
    { name: 'Value rule', text: 'Positive values let the widest palindrome at each centre win. If values can be zero or negative, check every radius instead of only the widest one.' },
    { name: 'Empty input', text: 'Return the agreed fallback (here None) before touching nums[0]. Problems with a required non-empty answer should use a sentinel instead.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'Loop over the 2n - 1 centres: even indices are one-wide centres and odd indices are two-wide centres, so every palindrome is reached from exactly one centre.' },
    { name: 'Recursive call', text: 'Described, not run: a helper expand(l, r) returns at once when l < 0, r >= n or nums[l] differs from nums[r]; otherwise it records the span and calls expand(l - 1, r + 1). The iterative while loop is the same walk.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'Step l to l - 1 and r to r + 1 only after the bounds check. Check l >= 0 before reading nums[l] and r < n before reading nums[r], in that order.' },
    { name: 'Null / empty check', text: 'Guard the empty list first, because the centre loop and prefix array assume at least one number.' },
    { name: 'Fallback', text: 'When no palindrome is recorded, return the fallback value. Every single number is a palindrome, so with at least one number the fallback is never used here.' },
  ],
};
