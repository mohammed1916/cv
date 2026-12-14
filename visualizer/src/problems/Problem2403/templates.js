// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Bitmask DP over killed monsters',
  templateName: 'problem2403-main',
  title: 'Minimum Time to Kill All Monsters',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Track the subset of monsters defeated, and extend it with each remaining monster.' },
  ],
  patterns: [
    { name: 'Bitmask DP over killed monsters', text: 'Track the subset of monsters defeated, and extend it with each remaining monster.' },
  ],
};
