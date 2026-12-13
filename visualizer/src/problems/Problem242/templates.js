// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the frequency-count method: tally one string up, the other down, and check that no tally goes negative.

const SIMILAR = [
  { number: 438, title: 'Find All Anagrams in a String', relation: 'variation_of', pattern: 'slide a fixed-size window and keep the same letter tally while the window moves' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'use a sorted or counted letter signature as the key that groups anagrams together' },
  { number: 383, title: 'Ransom Note', relation: 'similar_to', pattern: 'count letters in one string and check that the other string never needs more than is available' },
];

const CODE = `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            return False
    return True
`;

export const template = {
  category: 'Hashing',
  pattern: 'Frequency count with a balance check',
  templateName: 'frequency-count-balance',
  title: 'Valid anagram',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet', text: 'When the alphabet is fixed and small, replace the map with an array indexed by letter; the counting logic stays the same.' },
    { name: 'Case and symbols', text: 'Normalise the characters first, for example by ignoring case or spaces, then run the same tally on the cleaned strings.' },
    { name: 'Unicode input', text: 'When the characters are not limited to lowercase letters, keep a hash map so any character can be counted.' },
  ],
  patterns: [
    { name: 'Cheap length gate', text: 'Different lengths settle the answer immediately, so the counting work is only needed when the lengths match.' },
    { name: 'One tally, two directions', text: 'Adding for one string and subtracting for the other leaves every count at zero exactly when the letters match.' },
    { name: 'Early exit on negative', text: 'The first count below zero proves that the other string has an extra letter, so the function can return false without reading the rest.' },
  ],
};
