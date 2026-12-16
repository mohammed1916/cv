import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'count what must be inserted to make the sequence valid' },
  { number: 1541, title: 'Minimum Insertions to Balance a Parentheses String', relation: 'similar_to', pattern: 'insert only where the pattern breaks' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Another pattern', text: 'A different repeating pattern changes only the cycle used for matching.' },
    { name: 'Count insertions', text: 'Count the letters that must be inserted without building the string.' },
  ],
  patterns: [
    { name: 'Cycle through abc', text: 'Walk the word and cycle through a, b, c as the next expected letter.' },
    { name: 'Insert on mismatch', text: 'Count one insertion for each letter the word skips.' },
  ],
};
