// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Interactive',
  pattern: 'Representative list',
  templateName: 'approach-representative-list',
  title: 'Number of Unique Categories',
  similarProblems: [
    { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'count groups of items that are connected by a same-group answer' },
    { number: 721, title: 'Accounts Merge', relation: 'similar_to', pattern: 'merge items into groups when a match is found' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Costly comparison', text: 'If each comparison is expensive, compare only with the group representatives, as done here, rather than with every earlier element.' },
    { name: 'Group sizes', text: 'Keep a count with each representative to report group sizes as well as the number of groups.' },
  ],
  patterns: [
    { name: 'One representative per group', text: 'Every group is represented by its first element, so a new element needs one check per group.' },
    { name: 'Open a new group', text: 'If no representative matches, the element starts a new group and becomes its representative.' },
    { name: 'Empty input', text: 'With no elements there are no groups, so the count is zero.' },
  ],
};
