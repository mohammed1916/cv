// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'DP over road and skips',
  templateName: 'problem1883-main',
  title: 'Minimum Skips to Arrive at Meeting On Time',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Track the earliest arrival time for each count of skipped rests, road by road.' },
  ],
  patterns: [
    { name: 'DP over road and skips', text: 'Track the earliest arrival time for each count of skipped rests, road by road.' },
  ],
};
