import { meta } from './meta';
import { python } from './algorithm';

// Template stub for the guided pipeline: this folder's own Python solution. No similar problems are authored yet,
// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 984, title: 'String Without AAA or BBB', relation: 'similar_to', pattern: 'place letters in blocks without three equal in a row' },
    { number: 1405, title: 'Longest Happy String', relation: 'similar_to', pattern: 'greedy placement with a no-three-in-a-row rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other forbidden runs', text: 'If three-in-a-row is replaced by another banned pattern, change which block may follow which.' },
    { name: 'Count of strings', text: 'Count the legal strings instead of the longest by turning the table into a counting table.' },
  ],
  patterns: [
    { name: 'Track how it ends', text: 'The state records the last block placed, because that decides which block may come next.' },
    { name: 'Blocks are fixed', text: 'AA, BB and AB are indivisible; only the order and number of each block change.' },
    { name: 'Unused blocks', text: 'Not every block must be used, so the table compares using one more against stopping here.' },
  ],
};
