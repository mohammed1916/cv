// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def longest_self_contained(s):
    best = 0
    n = len(s)
    for left in range(n):
        counts = {}
        for right in range(left, n):
            counts[s[right]] = counts.get(s[right], 0) + 1
            # self-contained: the chosen letters appear only inside the window
            size = right - left + 1
            if size < n and all(
                s.count(ch) == counts[ch] for ch in counts
            ) and size > best:
                best = size
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Window whose letters are closed',
  templateName: 'closed-letter-window',
  title: 'Find longest self-contained substring',
  similarProblems: [
    { number: 1520, title: 'Maximum Number of Non-Overlapping Substrings', relation: 'similar_to', pattern: 'extend a substring until its letters are closed' },
    { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'expand and shrink windows over letters' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Shortest not longest', text: 'Keep the smallest closed window instead.' },
    { name: 'Whole string', text: 'Ignore the whole string if the rule forbids it.' },
  ],
  patterns: [
    { name: 'Closed set', text: 'A window is closed when no letter inside appears outside.' },
    { name: 'Grow from first', text: 'Start at each letter first occurrence and extend to cover all its copies.' },
  ],
};
