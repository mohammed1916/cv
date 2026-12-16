// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the character class scan: a word is valid when it has enough letters, digits and no forbidden letter.

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'scan characters with simple class tests' },
];

const CODE = `def is_valid(word):
    if len(word) < 3:
        return False
    vowels = set("aeiouAEIOU")
    has_vowel = any(c in vowels for c in word)
    has_consonant = any(c.isalpha() and c not in vowels for c in word)
    all_ok = all(c.isalnum() for c in word)
    return has_vowel and has_consonant and all_ok
`;

export const template = {
  category: 'Strings',
  pattern: 'Character class checks',
  templateName: 'character-class-validation',
  title: 'Valid word',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed set', text: 'Change the allowed characters to the set in the statement.' },
    { name: 'Length', text: 'Change the minimum length rule.' },
  ],
  patterns: [
    { name: 'Any and all', text: 'Each rule is a single pass check over the word.' },
    { name: 'Class sets', text: 'Vowels and consonants are sets, so a test is one lookup.' },
  ],
};
