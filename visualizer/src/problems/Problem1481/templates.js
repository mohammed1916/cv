// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Smallest groups first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "counting frequencies" },
  { number: 451, title: "Sort Characters By Frequency", relation: 'similar_to', pattern: "ordering groups by size" },
  { number: 1647, title: "Minimum Deletions to Make Character Frequencies Unique", relation: 'similar_to', pattern: "a greedy choice over counts" },
];

export const template = {
  category: "Greedy",
  pattern: "Smallest groups first",
  templateName: "small-groups-first",
  title: "Least Number of Unique Integers after K Removals",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest first", text: "Remove the biggest groups to maximise what stays." },
    { name: "Letters", text: "Count letters in place of numbers." },
  ],
  patterns: [
    { name: "Count then sort", text: "Sort the group sizes in increasing order." },
    { name: "Spend the budget", text: "Subtract each group from k until it no longer fits." },
  ],
};
