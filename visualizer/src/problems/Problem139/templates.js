// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix dynamic programme over a dictionary: dp[k] records whether the first k characters can be split into dictionary words.

const SIMILAR = [
  { number: 140, title: 'Word Break II', relation: 'variation_of', pattern: 'same prefix split, but every valid segmentation must be listed, so the search also rebuilds sentences' },
  { number: 472, title: 'Concatenated Words', relation: 'similar_to', pattern: 'a word counts when it can be split into other words from the same list, checked with the same prefix test' },
  { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'a prefix count built from short look-backs, where each position depends on the one or two positions before it' },
];

const CODE = `def word_break(s, word_dict):
    words = set(word_dict)
    n = len(s)
    can = [False] * (n + 1)
    can[0] = True
    for end in range(1, n + 1):
        for start in range(end):
            if can[start] and s[start:end] in words:
                can[end] = True
                break
    return can[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix reachability over a word set',
  templateName: 'prefix-dp-word-set',
  title: 'Word break',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output every split', text: 'Keep a list of predecessor positions or rebuild sentences with memoised recursion when every valid segmentation must be returned.' },
    { name: 'Count instead of test', text: 'Replace the boolean with a count: a position adds the counts of all valid earlier positions, and the answer is the final count.' },
    { name: 'Longest word bound', text: 'Store the longest word length and skip start positions that are further back than that bound, which trims the inner loop.' },
  ],
  patterns: [
    { name: 'Reachable prefixes', text: 'Each prefix is marked reachable when some earlier reachable prefix plus one dictionary word reaches it, so the answer for the whole string comes from the last cell.' },
    { name: 'Set lookup for words', text: 'Putting the dictionary in a set makes each substring test a constant-time membership check instead of a scan of the list.' },
    { name: 'Stop once decided', text: 'After a prefix is marked reachable, no other split can change its answer, so the inner search can end early.' },
  ],
};
