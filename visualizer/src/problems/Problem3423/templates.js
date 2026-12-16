// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Single scan with wraparound',
  templateName: 'problem3423-main',
  title: 'Maximum Difference Between Adjacent Elements in a Circular Array',
  similarProblems: [
    { number: 164, title: 'Maximum Gap', relation: 'similar_to', pattern: 'largest difference between neighbours' },
    { number: 1752, title: 'Check if Array Is Sorted and Rotated', relation: 'similar_to', pattern: 'wraparound comparison with a modulus' },
  ],
  code: python,
  commonChanges: [
    { name: 'Line, not circle', text: 'Without wrapping, stop at the second to last index.' },
    { name: 'Signed gap', text: 'Use the signed difference when direction matters instead of the absolute value.' },
    { name: 'Minimum gap', text: 'Track the smallest absolute gap by flipping the comparison.' },
  ],
  patterns: [
    { name: 'Single scan with wraparound', text: 'Compare each value with its right neighbour, and the last value with the first.' },
  ],
};
