// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a divide on rare characters: a character seen fewer than k times splits the text into parts that are solved separately.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a window over the text with a frequency check' },
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'similar_to', pattern: 'a sliding window with a count of distinct characters' },
  { number: 159, title: 'Longest Substring with At Most Two Distinct Characters', relation: 'variation_of', pattern: 'the same window with a smaller distinct-character limit' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Split on rare characters',
  templateName: 'split-on-weak-characters',
  title: 'Longest substring with at least K repeating characters',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Distinct limit', text: 'Count distinct characters in each segment and require each to appear at least k times.' },
    { name: 'Recursive split', text: 'Split the string at characters that appear fewer than k times, and recurse on each part.' },
    { name: 'Other counts', text: 'Change the minimum count per letter; the split rule stays the same.' },
  ],
  patterns: [
    { name: 'Split at bad letters', text: 'Any letter with fewer than k occurrences cannot be in the answer, so the string splits there.' },
    { name: 'Recurse on parts', text: 'Each part is solved on its own and the best length is kept.' },
    { name: 'Frequency first', text: 'Counting the letters first tells which positions must be split.' },
  ],
};
