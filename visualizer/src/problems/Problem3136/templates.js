// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 1704, title: 'Determine if String Halves Are Alike', relation: 'similar_to', pattern: 'test vowels in a string' },
    { number: 345, title: 'Reverse Vowels of a String', relation: 'similar_to', pattern: 'scan by character class' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Length rule', text: 'Change the minimum length.' },
    { name: 'Allowed symbols', text: 'Permit a different set of non-letter characters.' },
  ],
  patterns: [
    { name: 'Classify each character', text: 'Letters, digits, vowels and consonants are the only classes.' },
    { name: 'Need both', text: 'A valid word has a vowel and a consonant.' },
  ],
};
