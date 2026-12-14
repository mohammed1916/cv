// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a count for each value and a stack of values for each count, so pop takes the most recent value at the highest count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 155, title: 'Min Stack', relation: 'similar_to', pattern: 'a stack that also tracks a summary of its values' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'two structures kept in step so each operation is constant time' },
  { number: 460, title: 'LFU Cache', relation: 'variation_of', pattern: 'the same frequency counts, with eviction by lowest count' },
];

export const template = {
  category: 'Design',
  pattern: 'Frequency map and stack per frequency',
  templateName: 'frequency-map-stack-per-count',
  title: 'Maximum frequency stack',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Least frequent', text: 'Pop from the lowest count instead, which changes the structure to match the LFU rule.' },
    { name: 'Remove by value', text: 'Remove a given value from its frequency stack and update the highest count.' },
    { name: 'Counts only', text: 'Return only the count of the top item by keeping the highest count as a number.' },
  ],
  patterns: [
    { name: 'Highest count first', text: 'Keeping the highest count lets pop find the right stack in constant time.' },
    { name: 'Recent wins ties', text: 'Each count has its own stack, so the most recent push is on top.' },
    { name: 'Two maps agree', text: 'The count map and the stacks are updated together on every push and pop.' },
  ],
};
