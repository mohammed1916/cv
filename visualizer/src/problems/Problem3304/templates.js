// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a repeated doubling: each step appends a copy of the string with every letter moved one step, and the k-th character is read from the result.

export const template = {
  category: 'Simulation',
  pattern: 'Build by doubling until k is covered',
  templateName: 'doubling-string-build',
  title: 'Find the K-th character in string game I',
  similarProblems: [
    { number: 3307, title: 'Find the K-th Character in String Game II', relation: 'variation_of', pattern: 'the same doubling with a different letter update' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'index math over positions' },
  ],
  code: `def kth_character(k):
    word = "a"
    # each step appends the shifted copy of the word, doubling its length
    while len(word) < k:
        shifted = "".join(chr((ord(c) - ord("a") + 1) % 26 + ord("a")) for c in word)
        word += shifted
    return word[k - 1]
`,
  commonChanges: [
    { name: 'Shift', text: 'Change the shift amount in the letter update; the doubling stays the same.' },
  ],
  patterns: [
    { name: 'Doubling', text: 'Repeated doubling reaches position k in about log k steps.' },
  ],
};
