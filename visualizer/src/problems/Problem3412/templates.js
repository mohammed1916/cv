// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the last-unmarked-index stack: each letter pairs with the nearest earlier unmarked mirror letter.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash map of earlier positions answers a lookup for the current element' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack pairs each closing item with the nearest unmatched opener' },
];

const CODE = `def mirror_score(s):
    last = {}                              # letter -> stack of unmarked positions
    marked = [False] * len(s)
    score = 0
    for i, ch in enumerate(s):
        mirror = chr(ord('z') - (ord(ch) - ord('a')))
        if last.get(mirror):
            j = last[mirror].pop()         # nearest earlier unmarked mirror
            marked[i] = marked[j] = True
            score += i - j
        else:
            last.setdefault(ch, []).append(i)
    return score
`;

export const template = {
  category: 'Stack',
  pattern: 'Nearest unmatched partner',
  templateName: 'nearest-unmarked-partner',
  title: 'Mirror score by nearest unmarked partner',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Partner rule', text: 'Change the mirror function to change which letter counts as a partner.' },
    { name: 'Score rule', text: 'Change the score line to add a different function of the two positions.' },
    { name: 'Match order', text: 'Pop from the stack for the nearest match; use a queue for the earliest match.' },
  ],
  patterns: [
    { name: 'Per-key stack', text: 'Keep one list of open positions per key so the nearest partner is the last item.' },
    { name: 'Mark both ends', text: 'A match marks both positions, so neither can pair again.' },
  ],
};
