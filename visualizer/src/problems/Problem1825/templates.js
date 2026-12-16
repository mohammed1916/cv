// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Window plus sorted trimmed sums.
import { python } from './algorithm';

export const template = {
  category: 'Design',
  pattern: 'Window plus sorted trimmed sums',
  templateName: 'finding-mk-average',
  title: 'Finding MK Average',
  similarProblems: [
    { number: 295, title: 'Find Median from Data Stream', relation: 'similar_to', pattern: 'keep a sorted structure while values arrive' },
    { number: 480, title: 'Sliding Window Median', relation: 'similar_to', pattern: 'sorted structure with a moving window' },
    { number: 346, title: 'Moving Average from Data Stream', relation: 'variation_of', pattern: 'average of the most recent values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different trim', text: 'Change k to drop more or fewer values from each end.' },
    { name: 'Median instead', text: 'Keep only the middle value of the window.' },
    { name: 'Faster version', text: 'Use three sorted sets or a Fenwick tree to avoid sorting each time.' },
  ],
  patterns: [
    { name: 'Keep the last m', text: 'A queue holds the values in arrival order.' },
    { name: 'Sort the window', text: 'Sort a copy of the window to remove k from each end.' },
    { name: 'Average the middle', text: 'Add the rest and divide by m minus 2k.' },
  ],
};
