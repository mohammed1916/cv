// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Sorting',
  pattern: 'Sort and compare to the k-th largest',
  templateName: "count-elements-with-at-least-k-greater-values",
  title: "Count Elements With at Least K Greater Values",
  similarProblems: [
    { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'rank each value against the rest' },
    { number: 2148, title: 'Count Elements With Strictly Smaller and Greater Elements', relation: 'similar_to', pattern: 'compare each value against sorted extremes' },
  ],
  code: python,
  commonChanges: [
    { name: 'At most k', text: 'Change the comparison to count values with at most k greater ones.' },
    { name: 'Equal values', text: 'Equal values share a rank, so the threshold uses the sorted value, not the index.' },
  ],
  patterns: [
    { name: 'Threshold value', text: 'After sorting, an element counts when at least k strictly larger values sit above it, so compare it with the k-th largest value.' },
    { name: 'Edge case', text: 'If k is zero, every element qualifies.' },
  ],
};
