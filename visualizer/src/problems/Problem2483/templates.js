// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1422, title: 'Maximum Score After Splitting a String', relation: 'similar_to', pattern: 'score every split point from prefix and suffix counts' },
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'general_pattern', pattern: 'running best value while scanning once' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Running penalty',
  templateName: 'problem2483-main',
  title: 'Minimum Penalty for a Shop',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different cost', text: 'If late customers cost more than early closing, weight the two penalty changes differently.' },
    { name: 'Return the cost', text: 'Return the smallest penalty value instead of the hour when only the cost is asked.' },
  ],
  patterns: [
    { name: 'Moving hour', text: 'Closing one hour later removes a penalty for a customer and adds one for a quiet hour.' },
    { name: 'Earliest tie', text: 'Update the answer only on a strictly lower penalty so the earliest hour wins ties.' },
  ],
};
