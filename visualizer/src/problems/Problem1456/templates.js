// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fixed-length window: add the entering letter, remove the leaving one, and keep the best count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: 'Maximum Average Subarray I', relation: 'variation_of', pattern: 'a fixed window sum over the array' },
  { number: 1343, title: 'Number of Sub-arrays of Size K and Average Greater Than or Equal to Threshold', relation: 'similar_to', pattern: 'a fixed window compared with a bound' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a sliding window over the text' },
];

export const template = {
  category: 'Sliding window',
  pattern: 'Fixed window with a count',
  templateName: 'fixed-window-count',
  title: 'Maximum number of vowels in a substring of given length',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other class of letters', text: 'Change the set of letters that count.' },
    { name: 'Longest window', text: 'Find the longest window with at most a count.' },
    { name: 'Variable size', text: 'Grow and shrink the window for a bound.' },
  ],
  patterns: [
    { name: 'Add the entering letter', text: 'Each step adds the letter entering the window.' },
    { name: 'Remove the leaving letter', text: 'The letter that leaves the window is subtracted.' },
    { name: 'Track the best', text: 'The maximum count is kept as the window slides.' },
  ],
};
