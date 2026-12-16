// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two pointers with running sums.
import { python } from './algorithm';

export const template = {
  category: 'Two Pointers',
  pattern: 'Two pointers with running sums',
  templateName: 'get-the-maximum-score',
  title: 'Get the Maximum Score',
  similarProblems: [
    { number: 349, title: 'Intersection of Two Arrays', relation: 'general_pattern', pattern: 'two sorted lists compared for shared values' },
    { number: 986, title: 'Interval List Intersections', relation: 'general_pattern', pattern: 'two pointers advancing the smaller side' },
    { number: 88, title: 'Merge Sorted Array', relation: 'general_pattern', pattern: 'walk two sorted arrays together' },
  ],
  code: python,
  commonChanges: [
    { name: 'Three lists', text: 'Add a third pointer and switch among three running sums at every common value.' },
    { name: 'Unsorted input', text: 'Sort first, or use a hash map from value to position.' },
    { name: 'Modulus', text: 'Take the answer modulo a large prime only at the end, since the maximum compares real sums.' },
  ],
  patterns: [
    { name: 'Move the smaller pointer', text: 'Add the smaller value to its own sum and step it forward.' },
    { name: 'Shared value is a switch point', text: 'At equal values, both sums take the larger and add the shared value once.' },
    { name: 'Final answer', text: 'After both lists are done, the larger of the two sums is the best path.' },
  ],
};
