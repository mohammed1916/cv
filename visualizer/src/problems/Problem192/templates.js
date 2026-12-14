// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts equal items by sorting them so equal items sit next to each other, then ranks the counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 347, title: 'Top K Frequent Elements', relation: 'variation_of', pattern: 'counts items, then ranks the counts to keep the top few' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'compares counts of the same items, after sorting or counting them' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'sorts each item so equal groups share a key, then counts or groups them' },
];

export const template = {
  category: 'Sorting and counting',
  pattern: 'Sort, count runs, rank',
  templateName: 'sort-count-runs-rank',
  title: 'Word frequency',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Hash count', text: 'Use a dictionary of counts in place of sorting when the order of equal words does not matter; the ranking step is the same.' },
    { name: 'Top k only', text: 'Keep only the first k runs after ranking, instead of printing every word.' },
    { name: 'Ties', text: 'Sort ties by word as well as by count so the output order is fixed.' },
  ],
  patterns: [
    { name: 'Equal items adjacent', text: 'Sorting puts equal words together, so each run can be counted in one pass.' },
    { name: 'Count then rank', text: 'Counting produces pairs; ranking those pairs is a separate step on a smaller list.' },
    { name: 'Shell pipeline', text: 'Each stage reads the previous stage line by line, which is why the visual shows them in order.' },
  ],
};
