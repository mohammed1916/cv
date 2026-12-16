// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 155, title: 'Min Stack', relation: 'similar_to', pattern: 'heap of available stacks' },
  { number: 232, title: 'Implement Queue using Stacks', relation: 'similar_to', pattern: 'heap of available stacks' },
  { number: 895, title: 'Maximum Frequency Stack', relation: 'similar_to', pattern: 'heap of available stacks' },
];

export const template = {
  category: 'Design',
  pattern: 'Heap of available stacks',
  templateName: 'heap-available-stack',
  title: 'Dinner Plate Stacks',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Capacity', text: 'Larger capacity changes when a stack becomes full.' },
    { name: 'Pop rule', text: 'Pop from a given index adds a heap update.' },
  ],
  patterns: [
    { name: 'Lazy deletion', text: 'Skip heap entries that are no longer valid.' },
    { name: 'Trim empty tail', text: 'Shrink the stack list after pops.' },
  ],
};
