// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Score every student-mentor pair and search the assignments.
import { python } from './algorithm';

const SIMILAR = [
  { number: 526, title: "Beautiful Arrangement", relation: 'similar_to', pattern: "permutation search with pruning" },
  { number: 1066, title: "Campus Bikes II", relation: 'similar_to', pattern: "best total assignment with a mask" },
];

export const template = {
  category: "Backtracking",
  pattern: "Assign by permutation with pair scores",
  templateName: "assignment-backtracking",
  title: "Maximum compatibility sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bitmask DP", text: "Replace the permutation search with a mask of used mentors." },
    { name: "Different score", text: "Compute the pair score from another rule such as distance." },
  ],
  patterns: [
    { name: "Score matrix", text: "Precompute every pair score once." },
    { name: "Used set", text: "Track which mentors are taken." },
  ],
};
