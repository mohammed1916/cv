// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'SQL',
  pattern: 'Neighbour rows in sorted order',
  templateName: 'neighbour-pair-bounds',
  title: 'User activities within time bounds',
  similarProblems: [
    { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare each row with a neighbour in sorted order' },
    { number: 603, title: 'Consecutive Available Seats', relation: 'similar_to', pattern: 'find adjacent rows that satisfy a rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Gap limit', text: 'Change the allowed gap between the two sessions.' },
    { name: 'Same kind', text: 'Dropping the same-type rule pairs sessions of any kind.' },
  ],
  patterns: [
    { name: 'Sort inside a group', text: 'Order each user sessions by start time.' },
    { name: 'Compare with the next row', text: 'A user qualifies when two neighbours of one type start within the gap.' },
  ],
};
