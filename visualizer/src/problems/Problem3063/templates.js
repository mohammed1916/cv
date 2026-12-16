// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Linked List',
  pattern: 'Count then build',
  templateName: 'problem3063-main',
  title: 'Linked List Frequency',
  similarProblems: [
    { number: 83, title: 'Remove Duplicates from Sorted List', relation: 'similar_to', pattern: 'walk a list and track repeated values' },
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'count values with a hash map' },
  ],
  code: python,
  commonChanges: [
    { name: 'Sorted order', text: 'If the list is sorted, count runs in one pass without a map.' },
    { name: 'Output order', text: 'Build the new list in first-seen order or in value order, depending on the rule.' },
  ],
  patterns: [
    { name: 'Count first', text: 'One pass fills a map of value to count.' },
    { name: 'Build second', text: 'A second pass builds one node per distinct value.' },
  ],
};
