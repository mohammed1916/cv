// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'similar_to', pattern: 'boundary search on a sorted run' },
  { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'boundary search on a sorted run' },
  { number: 229, title: 'Majority Element II', relation: 'similar_to', pattern: 'boundary search on a sorted run' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Boundary search on a sorted run',
  templateName: 'sorted-run-boundary',
  title: 'Check If a Number Is Majority Element in a Sorted Array',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Shortcut', text: 'Check the element half a window ahead of the first hit instead of finding both bounds.' },
    { name: 'Threshold', text: 'Change half to a third for a different majority rule.' },
  ],
  patterns: [
    { name: 'Left and right bound', text: 'Run two binary searches, one biased to each side.' },
    { name: 'Count by index gap', text: 'The run length is last minus first plus one.' },
  ],
};
