// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix table: ways[i] counts the splits of the first i characters, built from earlier cut points.

const SIMILAR = [
  { number: 91, title: 'Decode Ways', relation: 'variation_of', pattern: 'prefix table where the last piece is one or two digits with no leading zero' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'prefix flags over cut points, with a legal last piece checked at each end' },
  { number: 1977, title: 'Number of Ways to Separate Numbers', relation: 'similar_to', pattern: 'count splits of a digit string under a non-decreasing rule' },
];

const CODE = `def count_splits(s, k):
    MOD = 1000000007
    n = len(s)
    ways = [0] * (n + 1)
    ways[0] = 1
    for i in range(1, n + 1):
        for j in range(i):              # the last piece is s[j:i]
            if s[j] == '0':
                continue
            if int(s[j:i]) <= k:
                ways[i] = (ways[i] + ways[j]) % MOD
    return ways[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix table over cut points',
  templateName: 'prefix-split-count',
  title: 'Count splits of a digit string under a value limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Piece limit', text: 'Change the value test to match the allowed piece size, such as a length cap or a range.' },
    { name: 'Leading zeros', text: 'Keep the zero check on the first character of each piece, since it decides which cuts are legal.' },
    { name: 'Modulus', text: 'Apply the modulus at every addition so the counts stay small.' },
  ],
  patterns: [
    { name: 'One entry per prefix', text: 'Each prefix length gets one count, built only from earlier prefix lengths.' },
    { name: 'Last piece decides', text: 'Every count comes from asking which piece ends the prefix, so each piece is checked once.' },
    { name: 'Empty prefix base', text: 'The empty prefix has exactly one way, which seeds every later count.' },
  ],
};
