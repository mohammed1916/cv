// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries every subset of customers, and records which quantities each subset can satisfy.
import { python } from './algorithm';

const SIMILAR = [
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a bitmask over items assigned so far' },
  { number: 1723, title: 'Find Minimum Time to Finish All Jobs', relation: 'similar_to', pattern: 'assigns items to groups with a subset DP' },
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'a bitmask of items already handled' },
];

export const template = {
  category: 'Subset DP',
  pattern: 'Subset DP over customers',
  templateName: 'subset-dp-customers',
  title: 'Distribute repeating integers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More values', text: 'Keep the subset table; add more quantity values.' },
    { name: 'Return the split', text: 'Store the chosen subset to show each customer receives.' },
    { name: 'Smaller counts', text: 'Prune subsets whose total exceeds the stock.' },
  ],
  patterns: [
    { name: 'Subset sums', text: 'A subset is satisfiable when its demand fits the counts that remain.' },
    { name: 'Each customer once', text: 'Each customer is assigned to a group of values once.' },
    { name: 'Exponential in customers', text: 'The subset count grows with the number of customers.' },
  ],
};
