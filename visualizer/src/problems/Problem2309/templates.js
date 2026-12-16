// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Collect the lowercase and uppercase letters, then return the greatest letter present in both.

const SIMILAR = [
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'single pass with a simple test' },
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'scan with a set of seen letters' },
  { number: 1704, title: 'Determine if String Halves Are Alike', relation: 'similar_to', pattern: 'vowel set membership' },
];

const CODE = `lowers = set(c for c in s if c.islower())
uppers = set(c for c in s if c.isupper())
for letter in reversed(ALPHABET):          # Z to A
    if letter.lower() in lowers and letter in uppers:
        return letter
return ""
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Set membership in both cases',
  templateName: 'both-cases-set',
  title: 'Greatest English Letter in Upper and Lower Case',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Letter set', text: 'Change the alphabet order to answer a different greatest-letter rule.' },
    { name: 'No pair', text: 'Return an empty answer when no letter has both cases.' },
    { name: 'Length', text: 'Short strings still need the same two sets.' },
  ],
  patterns: [
    { name: 'Two membership sets', text: 'A letter counts only if both cases appear.' },
    { name: 'Reverse scan', text: 'Walking from Z to A finds the greatest letter first.' },
    { name: 'Bit mask option', text: 'A bit per letter can also track the two cases.' },
  ],
};
