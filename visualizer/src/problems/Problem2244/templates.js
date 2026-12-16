// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1481, title: "Least Number of Unique Integers after K Removals", relation: 'similar_to', pattern: "count frequencies first" },
  { number: 781, title: "Rabbits in Forest", relation: 'similar_to', pattern: "group by count" },
  { number: 1189, title: "Maximum Number of Balloons", relation: 'similar_to', pattern: "frequency-based counting" },
];

export const template = {
  category: "Greedy",
  pattern: "Ceiling of count over three",
  templateName: "minimum-rounds-to-complete-all-tasks",
  title: "Minimum Rounds to Complete All Tasks",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Batch sizes", text: "Other batch sizes change the divisor and the impossible counts." },
    { name: "Sum rounds", text: "Add rounds per group." },
  ],
  patterns: [
    { name: "Count by value", text: "Group tasks of the same difficulty." },
    { name: "Three per round", text: "Use groups of three and fix the remainder with a pair." },
  ],
};
