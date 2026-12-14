// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Dynamic programming over factories',
  templateName: 'problem2463-main',
  title: 'Minimum Total Distance Traveled',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Process factories in order and decide how many robots each takes, carrying the best cost for each prefix of robots.' },
  ],
  patterns: [
    { name: 'Dynamic programming over factories', text: 'Process factories in order and decide how many robots each takes, carrying the best cost for each prefix of robots.' },
  ],
};
