// Template for the guided pipeline’s Similar, Template, Changes and Patterns stages.
// The template is a word-by-word rewrite: apply the vowel rule to each word, then append a suffix that grows with the word’s position.
import { python } from './algorithm';

const SIMILAR = [
  { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'scan the words from one end and stop at the first target' },
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'split words, transform them, then join' },
  { number: 557, title: 'Reverse Words in a String III', relation: 'similar_to', pattern: 'a word-level transform applied to each word in turn' },
];

export const template = {
  category: 'String',
  pattern: 'Word-by-word rewrite',
  templateName: 'word-rewrite',
  title: 'Goat Latin',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different vowel set', text: 'Change only the lookup for vowels; the rest of the rewrite is the same.' },
    { name: 'Suffix rule', text: 'Change the suffix formula, such as a fixed tail, while keeping the word loop.' },
    { name: 'Sentence joins', text: 'Join the rewritten words with a single space to keep the spacing rule.' },
  ],
  patterns: [
    { name: 'Vowel decides the form', text: 'A word that starts with a vowel is kept, and a consonant start moves its first letter to the end.' },
    { name: 'Index sets the suffix', text: 'The suffix length grows with the word’s position, so the count is tracked in the loop.' },
    { name: 'Build, then join', text: 'Collect the rewritten words and join them once at the end.' },
  ],
};
