// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tracks counts per prefix and count-of-counts, and tests whether removing one element can make every frequency equal.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'a set of frequencies checks a property of the counts' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'frequencies bucketed by count' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'buckets of characters by their count' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Count of counts over prefixes',
  templateName: 'count-of-counts',
  title: 'Maximum equal frequency',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sort the counts', text: 'Sort the frequency list at each prefix; it is simpler but slower.' },
    { name: 'Single value', text: 'When one value is left, the answer is the prefix length; the test is the same count-of-counts check.' },
    { name: 'Per prefix', text: 'Check each prefix as it grows, keeping the largest valid length.' },
  ],
  patterns: [
    { name: 'Count of counts', text: 'Keeping how many values have each frequency makes the equality test constant time.' },
    { name: 'Remove one', text: 'Removing one occurrence moves exactly one value to a lower frequency.' },
    { name: 'Equal frequency cases', text: 'Equal counts, one value with count one, or a single frequency all make a valid prefix.' },
  ],
};
