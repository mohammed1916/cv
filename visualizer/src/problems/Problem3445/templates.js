import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3442, title: 'Maximum Difference Between Even and Odd Frequency I', relation: 'similar_to', pattern: 'same rule on the whole string' },
    { number: 1915, title: 'Number of Wonderful Substrings', relation: 'similar_to', pattern: 'prefix parity states' },
  ],
  code: python,
  commonChanges: [
    { name: 'Whole string', text: 'Without the minimum length, use whole-string counts only.' },
    { name: 'Larger alphabet', text: 'For more letters, loop over each letter pair; the cost grows with the pair count.' },
    { name: 'Parity target', text: 'Change which parity is required for each letter.' },
  ],
  patterns: [
    { name: 'Pair of digits', text: 'Fix which two digits are the odd and even targets, then scan the string.' },
    { name: 'Prefix parity table', text: 'Keep the best earlier prefix for each parity pair so a valid left edge is found in O(1).' },
  ],
};
