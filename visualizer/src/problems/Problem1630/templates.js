// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort then check differences.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1502, title: "Can Make Arithmetic Progression From Sequence", relation: 'similar_to', pattern: "sort and compare gaps" },
  { number: 413, title: "Arithmetic Slices", relation: 'similar_to', pattern: "equal consecutive differences" },
];

export const template = {
  category: "Sorting",
  pattern: "Sort then check differences",
  templateName: 'problem1630-main',
  title: "Arithmetic Subarrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Check without sort", text: "Use the min, max, and a set of values to avoid sorting each slice." },
    { name: "Many queries", text: "Reuse the same helper per query." },
  ],
  patterns: [
    { name: "Constant difference", text: "All consecutive gaps must be identical." },
    { name: "Slice then test", text: "Handle each range independently." },
  ],
};
