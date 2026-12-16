// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Counting with sorted arrays",
  templateName: "maximum-frequency-of-an-element-after-performing-operations-ii",
  title: "Maximum Frequency of an Element After Performing Operations II",
  similarProblems: [
    { number: 3346, title: 'Maximum Frequency of an Element After Performing Operations I', relation: 'similar_to', pattern: 'same idea with a smaller input range' },
    { number: 1838, title: 'Frequency of the Most Frequent Element', relation: 'similar_to', pattern: 'make many numbers equal with a bounded budget' },
    { number: 2779, title: 'Maximum Beauty of an Array After Applying Operation', relation: 'similar_to', pattern: 'numbers within k of a target form an interval' },
  ],
  code: python,
  commonChanges: [
    { name: 'Wide values', text: 'When values are huge, only each number and each number plus or minus k are useful targets, so sweep those event points.' },
    { name: 'Operation limit', text: 'The free (already equal) values are added to at most the allowed number of moved values.' },
    { name: 'Different reach', text: 'If each number can move by a different amount, the interval around it changes width, but the sweep is the same.' },
  ],
  patterns: [
    { name: "Counting with sorted arrays", text: "Sort the values and count the numbers that reach each candidate with binary search." },
  ],
};
