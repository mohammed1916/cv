// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy chain: join two words with the largest overlap, then try every order.

const SIMILAR = [
  { number: 1081, title: 'Smallest Subsequence of Distinct Characters', relation: 'similar_to', pattern: 'greedy choice of the smallest result' },
  { number: 2800, title: 'Shortest String That Contains Three Strings', relation: 'similar_to', pattern: 'merge strings by their overlaps' },
];

const CODE = `from itertools import permutations

def overlap(a, b):
    for k in range(min(len(a), len(b)), -1, -1):
        if a.endswith(b[:k]):
            return k
    return 0

def shortest_superstring(words):
    best = None
    for order in permutations(words):
        s = order[0]
        for w in order[1:]:
            s += w[overlap(s, w):]
        if best is None or (len(s), s) < (len(best), best):
            best = s
    return best
`;

export const template = {
  category: 'String',
  pattern: 'Merge by overlap, try orders',
  templateName: 'overlap-merge-orders',
  title: 'Shortest string that contains every word',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word count', text: 'Permutations grow fast, so use a bitmask DP when there are many words.' },
    { name: 'Tie rule', text: 'Change the tie break when another result should be preferred.' },
    { name: 'Containment', text: 'Drop words that already appear inside another word first.' },
  ],
  patterns: [
    { name: 'Overlap merge', text: 'Two words join with the longest suffix-prefix overlap.' },
    { name: 'Try orders', text: 'Each order is merged, and the shortest result is kept.' },
  ],
};
