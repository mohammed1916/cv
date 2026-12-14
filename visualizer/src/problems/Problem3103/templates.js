// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Distinct tags then rank',
  templateName: 'problem3103-main',
  title: 'Find Trending Hashtags II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Reduce each tweet to its distinct tags, filter by date, count, and rank by use and name.' },
  ],
  patterns: [
    { name: 'Distinct tags then rank', text: 'Reduce each tweet to its distinct tags, filter by date, count, and rank by use and name.' },
  ],
};
