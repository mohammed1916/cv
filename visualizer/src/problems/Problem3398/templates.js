// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary search on length: test whether a substring length works, where each block of identical characters must stay short.

export const template = {
  category: 'Binary Search',
  pattern: 'Search on the answer length',
  templateName: 'length-binary-search',
  title: 'Smallest substring with identical characters I',
  similarProblems: [
    { number: 1446, title: 'Consecutive Characters', relation: 'similar_to', pattern: 'measure runs of identical characters' },
    { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window with a limit' },
  ],
  code: `def smallest_identical_block(s, flips):
    def fits(length):
        # with at most flips changes, every block must be shorter than length
        changes = 0
        for i in range(len(s)):
            start = max(0, i - length + 1)
            block = s[start:i + 1]
            if len(block) == length and len(set(block)) == 1:
                changes += 1
        return changes <= flips

    lo, hi = 1, len(s)
    while lo < hi:
        mid = (lo + hi) // 2
        if fits(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
  commonChanges: [
    { name: 'Changes', text: 'Change how flips are counted; the binary search on length stays.' },
  ],
  patterns: [
    { name: 'Monotone length', text: 'A longer allowed block is always easier, so binary search works.' },
  ],
};
