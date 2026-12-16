// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the substring count map: for each string, collect its substrings and keep the shortest one unique to it.

const SIMILAR = [
  { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'compare strings through shared prefixes' },
];

const CODE = `def shortest_unique(arr):
    owners = {}                                   # substring -> set of string indices
    for i, s in enumerate(arr):
        for a in range(len(s)):
            for b in range(a + 1, len(s) + 1):
                owners.setdefault(s[a:b], set()).add(i)
    out = []
    for i, s in enumerate(arr):
        best = ""
        for a in range(len(s)):
            for b in range(a + 1, len(s) + 1):
                sub = s[a:b]
                if owners[sub] == {i} and (not best or len(sub) < len(best) or (len(sub) == len(best) and sub < best)):
                    best = sub
        out.append(best)
    return out
`;

export const template = {
  category: 'Strings',
  pattern: 'Substring ownership map',
  templateName: 'substring-owner-map',
  title: 'Shortest uncommon substring in an array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the lexicographic tie break to the one in the statement.' },
    { name: 'Scope', text: 'Limit the substring length when the input is large.' },
  ],
  patterns: [
    { name: 'Owner sets', text: 'A substring is uncommon when only one string owns it.' },
    { name: 'Shortest first', text: 'Scan candidates by length so the first unique one wins.' },
  ],
};
