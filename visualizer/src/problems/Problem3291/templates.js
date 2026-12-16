// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy prefix match: at each step take the longest prefix of the target that some string can supply.

export const template = {
  category: 'Greedy',
  pattern: 'Longest prefix match with a trie',
  templateName: 'prefix-trie-greedy',
  title: 'Minimum number of valid strings to form target I',
  similarProblems: [
    { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'split a target into dictionary pieces' },
    { number: 140, title: 'Word Break II', relation: 'similar_to', pattern: 'split a target using a dictionary' },
  ],
  code: `def min_valid_strings(words, target):
    # the string is built from prefixes; greedily cover the target with the longest matching prefix
    count = 0
    i = 0
    while i < len(target):
        best = 0
        for w in words:
            k = 0
            while k < len(w) and i + k < len(target) and w[k] == target[i + k]:
                k += 1
            best = max(best, k)
        if best == 0:
            return -1
        count += 1
        i += best
    return count
`,
  commonChanges: [
    { name: 'Input size', text: 'For many words, replace the scan with a trie that finds the longest prefix quickly.' },
  ],
  patterns: [
    { name: 'Longest match', text: 'Taking the longest valid piece first covers the target with the fewest pieces.' },
  ],
};
