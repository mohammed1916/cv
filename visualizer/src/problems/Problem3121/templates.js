// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def count_special_characters_ii(word):\n    first_upper = {}\n    last_lower = {}\n    for i, ch in enumerate(word):\n        if ch.isupper():\n            if ch not in first_upper:\n                first_upper[ch] = i\n        else:\n            last_lower[ch] = i\n    count = 0\n    for ch, last in last_lower.items():\n        up = ch.upper()\n        if up in first_upper and last < first_upper[up]:\n            count += 1\n    return count\n";

export const template = {
  category: "String",
  pattern: "Counting letters with case states",
  templateName: "letter-case-states",
  title: "Count the Number of Special Characters II",
  similarProblems: [
    { number: 3120, title: 'Count the Number of Special Characters I', relation: 'variation_of', pattern: 'the simpler version without the order rule' },
    { number: 2309, title: 'Greatest English Letter in Upper and Lower Case', relation: 'similar_to', pattern: 'test a letter for both cases' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Strict order', text: 'Require all uppercase before all lowercase to flip the rule.' },
    { name: 'One copy', text: 'If only one copy of each case exists, order is just index comparison.' },
  ],
  patterns: [
    { name: 'Track positions', text: 'Remember the last lowercase index and the first uppercase index.' },
    { name: 'Compare', text: 'A letter counts when its last lowercase comes before its first uppercase.' },
  ],
};
