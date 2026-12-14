// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds a lookup from each id to its counts, then reads the counts for each chest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'builds a set of ids for fast lookup' },
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'counts matches by id' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set of seen keys' },
];

export const template = {
  category: 'Hashing lookup',
  pattern: 'Lookup by id',
  templateName: 'lookup-by-id',
  title: 'Count apples and oranges in chests',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other fruit', text: 'Count a different item type with the same lookup.' },
    { name: 'Missing ids', text: 'Return zero for a chest with no matching box.' },
    { name: 'Totals', text: 'Sum the counts in a different way.' },
  ],
  patterns: [
    { name: 'Index by id', text: 'A lookup by id makes each chest a single step.' },
    { name: 'Count per id', text: 'Each box adds one to the count for its chest.' },
    { name: 'Linear work', text: 'One pass over the boxes and one over the chests.' },
  ],
};
