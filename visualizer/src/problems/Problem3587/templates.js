// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Count the two starts",
  templateName: "minimum-adjacent-swaps-to-alternate-parity",
  title: "Minimum Adjacent Swaps to Alternate Parity",
  similarProblems: [
    { number: 1864, title: 'Minimum Number of Swaps to Make the Binary String Alternating', relation: 'similar_to', pattern: 'compare two target patterns' },
    { number: 922, title: 'Sort Array By Parity II', relation: 'similar_to', pattern: 'place evens and odds alternately' },
  ],
  code: python,
  commonChanges: [
    { name: 'Impossible counts', text: 'If the counts differ by more than one, no alternation is possible.' },
    { name: 'Two starts', text: 'Try both parities as the first.' },
    { name: 'Distance sum', text: 'Sum the distances between each value and its target slot.' },
  ],
  patterns: [
    { name: "Count the two starts", text: "Count the even and odd values, and compute the swap cost for starting with an even value and for starting with an odd value." },
  ],
};
