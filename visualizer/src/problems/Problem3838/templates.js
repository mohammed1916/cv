// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template maps each word to a value by summing character weights and reducing by a modulus.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a lookup table from a key to a computed value' },
];

const CODE = `def weighted_word_mapping(words, weights):
    out = []
    for w in words:
        total = sum(weights[ord(c) - ord("a")] for c in w)
        out.append(chr(ord("z") - total % 26))
    return "".join(out)
`;

export const template = {
  category: 'Strings',
  pattern: 'Weighted character sum',
  templateName: 'weighted-sum-map',
  title: 'Weighted word mapping',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Weights', text: 'Change the weight table to the values in the statement.' },
    { name: 'Output map', text: 'Change the final mapping from a number to a character.' },
  ],
  patterns: [
    { name: 'Char weights', text: 'A table of weights turns each letter into a number.' },
    { name: 'Modular map', text: 'A modulus keeps the result in the output range.' },
  ],
};
