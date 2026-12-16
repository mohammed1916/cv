// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shared-prefix search that allows one deletion inside the prefix.

const SIMILAR = [
  { number: 14, title: 'Longest Common Prefix', relation: 'variation_of', pattern: 'compare strings position by position' },
  { number: 1400, title: 'Construct K Palindrome Strings', relation: 'similar_to', pattern: 'count characters that break a match' },
];

const CODE = `def lcp_after_one_removal(words):
    def match_len(a, b):
        i = 0
        while i < min(len(a), len(b)) and a[i] == b[i]:
            i += 1
        return i

    best = 0
    base = words[0]
    for i in range(len(base)):
        # try removing base[i] from every word, keep the longest shared prefix
        trimmed = [base[:i] + base[i + 1:]] + [w for w in words[1:]]
        common = trimmed[0]
        for w in trimmed[1:]:
            common = common[:match_len(common, w)]
        best = max(best, len(common))
    return best
`;

export const template = {
  category: 'String',
  pattern: 'Shared prefix with one skip',
  templateName: 'prefix-one-skip',
  title: 'Longest common prefix after one removal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Removal count', text: 'Allow more removals by tracking how many were used.' },
    { name: 'Which string', text: 'Change which string the removal applies to when only one word may change.' },
    { name: 'Empty result', text: 'Return zero when no common prefix exists.' },
  ],
  patterns: [
    { name: 'Shared prefix', text: 'The prefix is the part every word agrees on.' },
    { name: 'Try each deletion', text: 'Each position inside the prefix is tried once as a deletion.' },
  ],
};
