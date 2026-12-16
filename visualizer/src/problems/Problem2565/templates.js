import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'greedy match of one string inside another' },
  { number: 1574, title: 'Shortest Subarray to be Removed to Make Array Sorted', relation: 'similar_to', pattern: 'good prefix and good suffix joined across a removed middle' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Remove from s', text: 'If the removal were in s instead, swap the roles of the two strings.' },
    { name: 'Count removed letters', text: 'Return the length of the removed span instead of its score.' },
  ],
  patterns: [
    { name: 'Prefix and suffix', text: 'Match a prefix of t from the left and a suffix from the right.' },
    { name: 'Meet in the middle', text: 'The removed span is whatever lies between the two matches.' },
  ],
};
