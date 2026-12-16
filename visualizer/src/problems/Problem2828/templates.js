// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a letter-by-letter match: the string is an acronym when it equals the first letters of each word in order.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass comparing expected and actual values' },
  { number: 1812, title: 'Determine Color of a Chessboard Square', relation: 'similar_to', pattern: 'a direct check on the characters of a string' },
];

const CODE = `def isAcronym(words, s):
    if len(words) != len(s):
        return False
    return all(word[0] == ch for word, ch in zip(words, s))
`;

export const template = {
  category: 'Strings',
  pattern: 'Compare first letters',
  templateName: 'first-letter-match',
  title: 'Check if a string is an acronym of words',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Letter source', text: 'Use the last letter or a different position when the rule changes.' },
    { name: 'Case', text: 'Compare letters case-insensitively when the input mixes cases.' },
  ],
  patterns: [
    { name: 'Lengths first', text: 'A mismatch in length settles the answer at once.' },
    { name: 'Pairwise check', text: 'Compare the two sequences position by position.' },
  ],
};
