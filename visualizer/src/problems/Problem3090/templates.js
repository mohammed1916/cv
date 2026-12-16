// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_length_two_occurrences(s):
    counts = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while counts[ch] > 2:              # shrink until this letter appears at most twice
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with a count limit',
  templateName: 'window-count-limit',
  title: 'Maximum length substring with two occurrences',
  similarProblems: [
    { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window over characters' },
    { number: 159, title: 'Longest Substring with At Most Two Distinct Characters', relation: 'similar_to', pattern: 'window with a count limit' },
    { number: 904, title: 'Fruit Into Baskets', relation: 'similar_to', pattern: 'longest window within a limit' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Limit of three', text: 'Allow three copies by changing the shrink test.' },
    { name: 'Distinct letters', text: 'Count distinct letters instead of copies of one letter.' },
  ],
  patterns: [
    { name: 'Grow the window', text: 'Add one letter at a time on the right.' },
    { name: 'Shrink on a third copy', text: 'Move the left edge until the letter has at most two copies.' },
  ],
};
