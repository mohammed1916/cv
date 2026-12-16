// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Window pairs then count',
  templateName: 'approach-main-approach',
  title: 'Most Common Course Pairs',
  similarProblems: [
    { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare each row with its neighbours using a window function' },
    { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group and count matches' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Longer chains', text: 'Join more than one neighbour to count triples of courses.' },
    { name: 'Ordering rule', text: 'Order by a different column to change which courses are neighbours.' },
  ],
  patterns: [
    { name: 'Filter then pair', text: 'Keep qualifying users, order their courses, pair each with the next, then group by the pair.' },
    { name: 'Edge case', text: 'A user with a single course makes no pair.' },
  ],
};
