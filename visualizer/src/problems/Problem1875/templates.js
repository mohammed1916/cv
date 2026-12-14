// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups items by a shared value, then ranks the groups in a fixed order before numbering them.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1076, title: 'Project Employees II', relation: 'similar_to', pattern: 'groups rows by a key and aggregates each group' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins and groups rows by a key' },
  { number: 1075, title: 'Project Employees I', relation: 'similar_to', pattern: 'groups rows by key and averages' },
];

export const template = {
  category: 'Grouping and ranks',
  pattern: 'Group by key, then rank the groups',
  templateName: 'group-key-then-rank',
  title: 'Group employees by salary',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other key', text: 'Group by a different column.' },
    { name: 'Ranking order', text: 'Change the order used to number the groups.' },
    { name: 'Dense rank', text: 'Give tied groups the same number.' },
  ],
  patterns: [
    { name: 'Group first', text: 'All rows sharing the key are collected before any rank is given.' },
    { name: 'Number the groups', text: 'Each group takes its position in the ordering.' },
    { name: 'Sort once', text: 'Sorting the keys once gives the numbering.' },
  ],
};
