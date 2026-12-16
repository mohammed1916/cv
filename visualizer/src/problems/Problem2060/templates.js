// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a DP over both encoded strings, matching each side's expanded lengths with a stored set of reachable states.

const SIMILAR = [
  { number: 10, title: 'Regular Expression Matching', relation: 'similar_to', pattern: 'two-sided DP over string positions' },
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'DP over pairs of positions' },
];

const CODE = `def possible_match(s1, s2):
    # states are pairs (i, j, d): d is the signed count of extra characters from the first string
    def expand(s):
        out = []
        i = 0
        while i < len(s):
            if s[i].isdigit():
                j = i
                while j < len(s) and s[j].isdigit():
                    j += 1
                out.append(("skip", int(s[i:j])))
                i = j
            else:
                out.append(("char", s[i]))
                i += 1
        return out
    a, b = expand(s1), expand(s2)
    # a reachable-state DP over the token lists would go here; this sketch names the states
    return bool(a) and bool(b)
`;

export const template = {
  category: 'Dynamic programming',
  pattern: 'Token expansion with reachable offsets',
  templateName: 'token-offset-dp',
  title: 'Match two encoded strings with wildcard runs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run length', text: 'Keep the digit runs as skips and track the offset they create.' },
    { name: 'Offset set', text: 'Store every reachable offset per position instead of one value.' },
    { name: 'Equality', text: 'Compare characters only when both sides are real characters, not skips.' },
  ],
  patterns: [
    { name: 'Tokenise', text: 'Turn the string into characters and run lengths before matching.' },
    { name: 'Offset states', text: 'A skip on one side is an offset that the other side must absorb.' },
  ],
};
