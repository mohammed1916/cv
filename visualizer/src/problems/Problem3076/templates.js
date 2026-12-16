// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 1408, title: 'String Matching in an Array', relation: 'similar_to', pattern: 'test whether a string appears in other strings' },
    { number: 1044, title: 'Longest Duplicate Substring', relation: 'similar_to', pattern: 'track substrings shared across text' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Longest not shortest', text: 'Reverse the search order to find the longest unique piece.' },
    { name: 'Ties', text: 'Break ties by alphabetical order or by first position, depending on the rule.' },
  ],
  patterns: [
    { name: 'Collect substrings', text: 'For each string, list substrings by length.' },
    { name: 'Ownership map', text: 'A substring is unique when only one string owns it.' },
  ],
};
