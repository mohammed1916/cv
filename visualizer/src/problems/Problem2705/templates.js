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
    { number: 2625, title: 'Flatten Deeply Nested Array', relation: 'similar_to', pattern: 'recurse through nested arrays and rebuild the result' },
    { number: 2727, title: 'Is Object Empty', relation: 'similar_to', pattern: 'inspect the keys and values of a JSON value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Which values to drop', text: 'Drop only null, or keep 0 and empty strings, by changing the truthy test.' },
    { name: 'Drop empty containers', text: 'Remove containers that become empty after compaction by checking their size after the recursive call.' },
  ],
  patterns: [
    { name: 'Recurse by kind', text: 'Arrays, objects and plain values each have their own branch.' },
    { name: 'Filter then recurse', text: 'Test an entry before descending, so dropped entries are never visited.' },
    { name: 'Array indexes shift', text: 'In an array the kept items close ranks, while an object only loses keys.' },
  ],
};
