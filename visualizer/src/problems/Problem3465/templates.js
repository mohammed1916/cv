import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1517, title: 'Find Users With Valid E-Mails', relation: 'similar_to', pattern: 'match a text pattern in SQL' },
    { number: 1527, title: 'Patients With a Condition', relation: 'similar_to', pattern: 'filter rows by a pattern in a text column' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different format', text: 'Change the pattern; the filter and output columns stay.' },
    { name: 'Case rule', text: 'Use a case-sensitive test when upper-case letters are required.' },
    { name: 'Standalone check', text: 'Add boundary tests so the serial is not part of a longer word.' },
  ],
  patterns: [
    { name: 'Pattern filter', text: 'Keep only rows whose text matches the serial pattern with a non-letter or edge on both sides.' },
    { name: 'Stable output', text: 'Return product id and name, ordered by id.' },
  ],
};
