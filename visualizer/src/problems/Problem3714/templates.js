// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix counts per letter: two positions are balanced when the count differences match for every letter.

const SIMILAR = [
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'prefix balance values, the first position of each value' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix values and their first occurrences' },
];

const CODE = `def longest_balanced_substring(s):
    letters = sorted(set(s))
    best = 0
    for i in range(len(s)):
        counts = {c: 0 for c in letters}
        for j in range(i, len(s)):
            counts[s[j]] += 1
            values = set(counts.values())
            if len(values) == 1:         # all distinct letters tie
                best = max(best, j - i + 1)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Balanced substring by count profile',
  templateName: 'count-profile-balance',
  title: 'Longest balanced substring II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Profile', text: 'Store the count differences as a key so equal profiles give balanced substrings.' },
    { name: 'Alphabet', text: 'Use a fixed alphabet array instead of the letters present when the alphabet is known.' },
  ],
  patterns: [
    { name: 'Profile equality', text: 'Two positions with the same count profile bound a balanced substring.' },
    { name: 'Tie check', text: 'A set of counts with one value means every letter ties.' },
  ],
};
