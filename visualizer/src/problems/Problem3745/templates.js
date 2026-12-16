// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix maximum and suffix minimum',
  templateName: 'problem3745-main',
  title: 'Maximize Expression of Three Elements',
  similarProblems: [
    { number: 2874, title: 'Maximum Value of an Ordered Triplet II', relation: 'similar_to', pattern: 'best prefix value before a middle index and a best suffix after it' },
    { number: 238, title: 'Product of Array Except Self', relation: 'similar_to', pattern: 'prefix and suffix arrays combined at each index' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different signs', text: 'If the expression adds the third value, use the suffix maximum instead of the suffix minimum.' },
    { name: 'Constant space', text: 'Track running best values instead of full prefix arrays when possible.' },
  ],
  patterns: [
    { name: 'Fix the middle', text: 'For each middle index, combine the best earlier value with the best later value.' },
    { name: 'Edge case', text: 'Arrays shorter than three have no valid triple.' },
  ],
};
