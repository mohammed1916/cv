// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'SQL',
  pattern: 'Filter by all required conditions',
  templateName: 'filter-all-conditions',
  title: 'Find candidates for data scientist position',
  similarProblems: [
    { number: 1757, title: 'Recyclable and Low Fat Products', relation: 'similar_to', pattern: 'filter rows by several conditions' },
    { number: 595, title: 'Big Countries', relation: 'similar_to', pattern: 'a simple filter on row values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different skill list', text: 'Change the required set and the count of skills each person must have.' },
    { name: 'Extra skills', text: 'Skills outside the list are ignored, so only the required ones are counted.' },
  ],
  patterns: [
    { name: 'Count required skills', text: 'Group by person and count only the skills on the required list.' },
    { name: 'Keep full matches', text: 'A person qualifies only when the count equals the size of the list.' },
  ],
};
