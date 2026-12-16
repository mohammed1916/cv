// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pair sweep with a running best: for each pair of letters, track the best value that has both letters.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'running best that resets when it turns negative' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'Kadane-style running best with a reset rule' },
];

const CODE = `def largest_variance(s):
    letters = set(s)
    best = 0
    for a in letters:
        for b in letters:
            if a == b:
                continue
            opened = 0                       # count of a in the window
            paired = float("-inf")           # best value of a minus b with both present
            for c in s:
                if c == a:
                    opened += 1
                    paired += 1
                elif c == b:
                    paired = max(paired - 1, opened - 1)
                    opened = max(opened, 0)
                best = max(best, paired)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Pair sweep with a reset rule',
  templateName: 'pair-kadane-variance',
  title: 'Largest gap between two letter counts in a substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet size', text: 'Keep the pair loop over present letters only, so the cost stays small.' },
    { name: 'Reset rule', text: 'Restart the running best when it would otherwise carry a bad prefix.' },
    { name: 'Substring or subsequence', text: 'The reset rule is what keeps the answer contiguous.' },
  ],
  patterns: [
    { name: 'Each pair separately', text: 'Every ordered pair of letters is solved on its own, then the best is kept.' },
    { name: 'Running best with reset', text: 'A running value is kept while it helps and reset when it stops helping.' },
    { name: 'Both letters required', text: 'The value counts only when the second letter appears, so the other side is set to a floor.' },
  ],
};
