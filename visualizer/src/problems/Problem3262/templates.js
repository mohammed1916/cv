// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 252, title: "Meeting Rooms", relation: "similar_to", pattern: "test whether two time ranges overlap" },
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "overlapping time ranges" },
];

export const template = {
  category: 'Database',
  pattern: 'Pairwise shift checks',
  templateName: 'approach-pairwise-shift-checks',
  title: 'Find Overlapping Shifts',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Touching shifts", text: "Decide whether a shift ending at t and another starting at t overlap; here they do not." },
    { name: "Count rule", text: "Count each overlapping pair once by requiring the first id to be smaller." },
    { name: "Output", text: "Group by employee and sort by employee id." },
  ],
  patterns: [
    { name: "Pair self join", text: "Join the table to itself on the employee." },
    { name: "Overlap test", text: "Two shifts overlap when each starts before the other ends." },
  ],
};
