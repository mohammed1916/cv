// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Single pass for the minimum',
  templateName: 'approach-single-pass',
  title: 'Earliest Time to Finish One Task',
  similarProblems: [
    { number: 1672, title: 'Richest Customer Wealth', relation: 'similar_to', pattern: 'compute a value per row and keep the best' },
    { number: 2057, title: 'Smallest Index With Equal Value', relation: 'similar_to', pattern: 'one scan that keeps the first item meeting a rule' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Latest finish', text: 'Take the maximum of the end times to find when the last task ends.' },
    { name: 'Also report which', text: 'Keep the index of the best task, not only its time.' },
  ],
  patterns: [
    { name: 'Compute then compare', text: 'Compute start plus duration for each task and compare to the best so far.' },
    { name: 'Edge case', text: 'Ties keep either task because the time is the same.' },
  ],
};
