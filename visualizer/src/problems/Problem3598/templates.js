// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix and suffix maximum over adjacent pair values, so one removal is answered in O(1).

const SIMILAR = [
  { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'shared prefix of strings, computed character by character' },
  { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'prefix and suffix tables answer a leave-one-out query' },
];

const CODE = `def lcp_after_one_removal(words):
    def lcp(a, b):
        k = 0
        while k < min(len(a), len(b)) and a[k] == b[k]:
            k += 1
        return k

    m = len(words)
    pair = [lcp(words[i], words[i + 1]) for i in range(m - 1)]
    prefix_max = [0] * len(pair)         # best pair value among pair[0..i]
    suffix_max = [0] * len(pair)         # best pair value among pair[i..end]
    run = 0
    for i, p in enumerate(pair):
        run = max(run, p)
        prefix_max[i] = run
    run = 0
    for i in range(len(pair) - 1, -1, -1):
        run = max(run, pair[i])
        suffix_max[i] = run
    answer = []
    for r in range(m):                   # remove words[r]
        best = 0
        if r - 2 >= 0:
            best = max(best, prefix_max[r - 2])
        if r + 1 < len(pair):
            best = max(best, suffix_max[r + 1])
        if 0 < r < m - 1:
            best = max(best, lcp(words[r - 1], words[r + 1]))
        answer.append(best)
    return answer
`;

export const template = {
  category: 'Strings',
  pattern: 'Prefix and suffix maxima',
  templateName: 'adjacent-pair-prefix-suffix',
  title: 'Longest common prefix between adjacent strings after removals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Removal count', text: 'Two removals need a prefix and suffix over pairs that skip one more element.' },
    { name: 'Match measure', text: 'Replace the shared-prefix function when the match is by suffix or by a set of characters.' },
  ],
  patterns: [
    { name: 'Leave-one-out', text: 'Removing one item only breaks its two neighbours, so prefix and suffix tables cover everything else.' },
    { name: 'Bridge pair', text: 'After a removal, the two words that become adjacent form one new pair to check.' },
  ],
};
