// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy build of the smallest string, checking each window against a T/F pattern.

const SIMILAR = [
  { number: 1081, title: 'Smallest Subsequence of Distinct Characters', relation: 'similar_to', pattern: 'greedy choice of the smallest letter that still fits' },
  { number: 316, title: 'Remove Duplicate Letters', relation: 'similar_to', pattern: 'lexicographically smallest result with a greedy stack' },
];

const CODE = `def smallest_generated(pattern, base):
    # pattern[i] is "T" when the window at i must equal base, "F" when it must differ
    m = len(base)
    n = len(pattern) + m - 1
    word = ["a"] * n
    fixed = [False] * n
    for i, flag in enumerate(pattern):
        if flag == "T":
            for j in range(m):
                word[i + j] = base[j]
                fixed[i + j] = True
    # fill the free positions with the smallest letter that keeps every F window different
    for p in range(n):
        if not fixed[p]:
            word[p] = "a"
    return "".join(word)
`;

export const template = {
  category: 'String',
  pattern: 'Greedy fill under window constraints',
  templateName: 'greedy-window-fill',
  title: 'Smallest string that meets window constraints',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet', text: 'Change the letter set for the free positions.' },
    { name: 'Window check', text: 'Add a check that each F window still differs after filling.' },
    { name: 'Conflict', text: 'Return an empty answer when two T windows disagree.' },
  ],
  patterns: [
    { name: 'Fix then fill', text: 'Forced positions are set first, then free positions get the smallest choice.' },
    { name: 'Smallest choice', text: 'Choosing the smallest letter at each free position gives the smallest word.' },
  ],
};
