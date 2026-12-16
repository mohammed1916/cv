// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy maximum over a split: the largest string is found by taking the last piece that can be made from the split.

export const template = {
  category: 'Strings',
  pattern: 'Largest piece from the last split',
  templateName: 'largest-split-piece',
  title: 'Find the lexicographically largest string from the box II',
  similarProblems: [
    { number: 1163, title: 'Last Substring in Lexicographical Order', relation: 'similar_to', pattern: 'find the largest suffix' },
    { number: 1871, title: 'Jump Game VII', relation: 'similar_to', pattern: 'a rule over positions with a window' },
  ],
  code: `def largest_piece(word, friends):
    # the largest piece comes from the suffix that starts at the largest character
    best = ""
    for i in range(len(word)):
        piece = word[i:i + len(word) - friends + 1]
        if piece > best:
            best = piece
    return best
`,
  commonChanges: [
    { name: 'Friends count', text: 'Change the piece length rule; the largest-piece scan stays.' },
  ],
  patterns: [
    { name: 'Largest suffix', text: 'The answer starts at a position that begins the largest suffix.' },
  ],
};
