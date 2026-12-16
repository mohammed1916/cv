// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def matches_after_replacement(s, sub, mappings):
    allowed = set()
    for old, new in mappings:
        allowed.add((old, new))            # each character of sub may become this character of s
    for i in range(len(s) - len(sub) + 1):
        ok = True
        for j in range(len(sub)):
            if sub[j] == s[i + j] or (sub[j], s[i + j]) in allowed:
                continue
            ok = False
            break
        if ok:
            return True
    return False
`;

export const template = {
  category: 'Strings',
  pattern: 'Sliding window with a lookup of allowed pairs',
  templateName: 'window-with-allowed-pairs',
  title: 'Find a pattern that matches after allowed letter swaps',
  similarProblems: [
    { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "slide a pattern across a string" },
    { number: 438, title: "Find All Anagrams in a String", relation: "similar_to", pattern: "fixed-length window match at each start" },
  ],
  code: CODE,
  commonChanges: [
    { name: "One-way mapping", text: "Replacements go one way only, so test the pair from the pattern letter to the text letter." },
    { name: "Reuse limits", text: "If each pair may be used once overall, the check must remember which pairs were spent." },
  ],
  patterns: [
    { name: "Pair set", text: "Store allowed replacement pairs in a set for constant-time lookup." },
    { name: "Try each start", text: "At every start, compare letter by letter and stop at the first mismatch." },
  ],
};
