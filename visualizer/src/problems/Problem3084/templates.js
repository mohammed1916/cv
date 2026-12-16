// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each occurrence of the character can start and end a substring with every later occurrence, so count the pairs including single letters.

const SIMILAR = [
  { number: 1512, title: 'Number of Good Pairs', relation: 'similar_to', pattern: 'count equal items then combine them' },
  { number: 2953, title: 'Count Complete Substrings', relation: 'similar_to', pattern: 'count substrings that meet a rule' },
  { number: 828, title: 'Count Unique Characters of All Substrings of a Given String', relation: 'similar_to', pattern: 'per-character contribution counting' },
];

const CODE = `def count_substrings(s, c):
    count = sum(1 for ch in s if ch == c)
    return count * (count + 1) // 2
`;

export const template = {
  category: 'Math',
  pattern: 'Count occurrences, then pairs',
  templateName: 'count-pairs-with-char',
  title: 'Count Substrings Starting and Ending with Given Character',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Character', text: 'Change c to count another character.' },
    { name: 'No match', text: 'A string without c gives zero.' },
    { name: 'Single occurrence', text: 'One occurrence gives one substring.' },
  ],
  patterns: [
    { name: 'Pairs with repeats', text: 'Start and end can be the same position.' },
    { name: 'Count then formula', text: 'One pass counts; arithmetic gives the answer.' },
    { name: 'Length free', text: 'The string length does not change the formula.' },
  ],
};
