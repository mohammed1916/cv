// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count pairs by height',
  templateName: 'problem3623-main',
  title: 'Count Number of Trapezoids I',
  similarProblems: [
    { number: 3625, title: 'Count Number of Trapezoids II', relation: 'similar_to', pattern: 'same count with any slope' },
    { number: 447, title: 'Number of Boomerangs', relation: 'similar_to', pattern: 'count pairs per group' },
  ],
  code: python,
  commonChanges: [
    { name: 'Modulus', text: 'Take the result under the modulus.' },
    { name: 'Pair count', text: 'Each row with c points has c(c-1)/2 pairs.' },
    { name: 'Avoid double', text: 'Use a running sum to avoid double counts.' },
  ],
  patterns: [
    { name: 'Count pairs by height', text: 'Count points at each height and combine the pairs of heights into trapezoids.' },
  ],
};
