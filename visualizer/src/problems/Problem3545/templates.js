import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1481, title: 'Least Number of Unique Integers after K Removals', relation: 'similar_to', pattern: 'remove the rarest values' },
    { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'work with sorted counts' },
  ],
  code: python,
  commonChanges: [
    { name: 'Exactly k distinct', text: 'If exactly k kinds are needed, pad when fewer remain.' },
    { name: 'Cost per letter', text: 'With different deletion costs, keep the letters with the highest cost total.' },
    { name: 'At most one letter', text: 'With k = 1, keep only the most common letter.' },
  ],
  patterns: [
    { name: 'Count letters', text: 'Count each letter and sort the counts from largest to smallest.' },
    { name: 'Keep the top k', text: 'Delete all letters outside the top k counts.' },
  ],
};
