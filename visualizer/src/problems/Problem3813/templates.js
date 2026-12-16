// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scores each character by its class and adds the scores up.

const SIMILAR = [
  { number: 1704, title: 'Determine if String Halves Are Alike', relation: 'similar_to', pattern: 'count vowels in a character class with a fixed set' },
  { number: 345, title: 'Reverse Vowels of a String', relation: 'similar_to', pattern: 'classify each letter as vowel or consonant' },
];

const CODE = `def vowel_consonant_score(s):
    vowels = set("aeiou")
    score = 0
    for ch in s:
        if ch in vowels:
            score += 1
        elif ch.isalpha():
            score -= 1
    return score
`;

export const template = {
  category: 'Strings',
  pattern: 'Character class score',
  templateName: 'character-class-score',
  title: 'Vowel-consonant score',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score weights', text: 'Change the weight for each class to the values in the statement.' },
    { name: 'Other characters', text: 'Decide how non-letters contribute, as the statement says.' },
  ],
  patterns: [
    { name: 'Class lookup', text: 'A set answers the class of each character in constant time.' },
    { name: 'Running total', text: 'One pass adds each character’s score to the total.' },
  ],
};
