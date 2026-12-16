// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts ordered letter triples with running counts, then tries each gap and letter for one insertion.

const SIMILAR = [
  { number: 115, title: 'Distinct Subsequences', relation: 'similar_to', pattern: 'running counts of matched prefixes of the pattern' },
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'scan for ordered letters with running positions' },
];

const CODE = `def count_lct(s):
    seen_l = seen_lc = total = 0
    for ch in s:
        if ch == "L":
            seen_l += 1
        elif ch == "C":
            seen_lc += seen_l            # every L before this C pairs with it
        elif ch == "T":
            total += seen_lc             # every L..C pair before this T
    return total

def max_after_one_insert(s):
    best = count_lct(s)
    for i in range(len(s) + 1):          # each gap
        for ch in "LCT":                 # each letter to insert
            best = max(best, count_lct(s[:i] + ch + s[i:]))
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Running counts, then try one insertion',
  templateName: 'running-count-one-insert',
  title: 'Maximum number of subsequences after one insertion',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pattern', text: 'Change the pattern letters; the running counts grow to match its length.' },
    { name: 'Insert count', text: 'Allow more insertions by adding a count layer for each insertion.' },
  ],
  patterns: [
    { name: 'Running counts', text: 'Each letter only needs the number of earlier partial matches.' },
    { name: 'Try each gap', text: 'The best insertion is found by checking every gap with every letter.' },
  ],
};
