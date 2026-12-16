// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the letter set check: a letter is special when it appears in both cases in the word.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count letters with a set or a hash table' },
];

const CODE = `def count_special(word):
    lower = {c for c in word if c.islower()}
    upper = {c for c in word if c.isupper()}
    return len({c for c in lower if c.upper() in upper})   # letters present in both cases
`;

export const template = {
  category: 'Strings',
  pattern: 'Set membership on letter cases',
  templateName: 'set-case-intersection',
  title: 'Count the number of special characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rule', text: 'Change the membership test when a letter must appear in a given order of cases.' },
    { name: 'Counting', text: 'Count occurrences instead of distinct letters when the statement asks for that.' },
  ],
  patterns: [
    { name: 'Two sets', text: 'Collect each case separately, then intersect.' },
    { name: 'Case mapping', text: 'Map a lower letter to its upper form to compare them.' },
  ],
};
