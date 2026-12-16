// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the positions that break the alternating pattern for each of the two phases.

const SIMILAR = [
  { number: 1758, title: 'Minimum Changes To Make Alternating Binary String', relation: 'similar_to', pattern: 'compare against both alternating patterns and take the cheaper one' },
  { number: 1578, title: 'Minimum Time to Make Rope Colorful', relation: 'similar_to', pattern: 'remove items so that no two neighbours match' },
];

const CODE = `def min_deletions_alternating(s):
    best = float("inf")
    for start in "01":
        mismatches = 0
        expect = start
        for ch in s:
            if ch != expect:
                mismatches += 1
            expect = "1" if expect == "0" else "0"
        best = min(best, mismatches)
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Two alternating targets',
  templateName: 'two-phase-mismatch',
  title: 'Minimum deletions to make an alternating substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet', text: 'Change the two phase characters if the alphabet is not binary.' },
    { name: 'Deletion rule', text: 'If deletions must form a contiguous piece, use a sliding window instead.' },
  ],
  patterns: [
    { name: 'Two phases', text: 'An alternating string has only two possible phases, so count both.' },
    { name: 'Mismatch count', text: 'Each mismatch is one character that must go.' },
  ],
};
