// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Merged intervals and powers of two',
  templateName: 'problem2963-main',
  title: 'Count the Number of Good Partitions',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Merge values whose first and last occurrences overlap into blocks; each boundary between blocks can be cut or not, giving 2^(blocks - 1).' },
  ],
  patterns: [
    { name: 'Merged intervals and powers of two', text: 'Merge values whose first and last occurrences overlap into blocks; each boundary between blocks can be cut or not, giving 2^(blocks - 1).' },
  ],
};
