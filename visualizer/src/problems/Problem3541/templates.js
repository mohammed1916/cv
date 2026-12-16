// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting pass: count each letter, then keep the best vowel and the best consonant.

const SIMILAR = [
  { number: 1544, title: 'Make The String Great', relation: 'similar_to', pattern: 'a scan that classifies each letter' },
  { number: 1941, title: 'Check if All Characters Have Equal Number of Occurrences', relation: 'similar_to', pattern: 'count letters and compare the counts' },
];

const CODE = `from collections import Counter

VOWELS = set("aeiou")

def most_frequent_vowel_and_consonant(s):
    counts = Counter(ch for ch in s if ch.isalpha())
    best_vowel = max((c for ch, c in counts.items() if ch in VOWELS), default=0)
    best_consonant = max((c for ch, c in counts.items() if ch not in VOWELS), default=0)
    return best_vowel + best_consonant
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Count, then best per class',
  templateName: 'count-best-per-class',
  title: 'Most frequent vowel plus most frequent consonant',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Classes', text: 'Change the vowel set when the classes are different.' },
    { name: 'Combine', text: 'Use max or a product instead of the sum when the output combines them differently.' },
    { name: 'Case', text: 'Lowercase the input before counting when case should not matter.' },
  ],
  patterns: [
    { name: 'Count once', text: 'A single count table serves both answers.' },
    { name: 'Best per class', text: 'Each class keeps its own maximum.' },
  ],
};
