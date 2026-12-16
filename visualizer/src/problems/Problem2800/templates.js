// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shortest superstring over permutations: try each order of the three strings and merge with overlaps.

const SIMILAR = [
  { number: 1239, title: 'Maximum Length of a Concatenated String with Unique Characters', relation: 'similar_to', pattern: 'try combinations of strings and keep the best result' },
  { number: 44, title: 'Wildcard Matching', relation: 'similar_to', pattern: 'match strings with a systematic comparison' },
];

const CODE = `from itertools import permutations

def shortest_string_with_three(a, b, c):
    def merge(x, y):
        if y in x:
            return x
        for k in range(min(len(x), len(y)), -1, -1):
            if x.endswith(y[:k]):
                return x + y[k:]
        return x + y
    best = None
    for p in permutations([a, b, c]):
        s = merge(merge(p[0], p[1]), p[2])
        if best is None or len(s) < len(best) or (len(s) == len(best) and s < best):
            best = s
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Overlap merge over orders',
  templateName: 'permutation-overlap-merge',
  title: 'Shortest string that contains three strings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of strings', text: 'Try more orders when more strings are given.' },
    { name: 'Tie rule', text: 'Change the tie break when several answers have the same length.' },
  ],
  patterns: [
    { name: 'Try all orders', text: 'With three strings there are only six orders to check.' },
    { name: 'Merge with overlap', text: 'Overlap the end of one string with the start of the next.' },
  ],
};
