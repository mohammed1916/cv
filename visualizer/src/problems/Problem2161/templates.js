// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Reorder values into those below a pivot, those equal to it and those above it, keeping each group in original order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "three-way partition" },
  { number: 86, title: "Partition List", relation: 'similar_to', pattern: "stable partition around a value" },
  { number: 905, title: "Sort Array By Parity", relation: 'similar_to', pattern: "partition by a rule" },
];

export const template = {
  category: "Partitioning",
  pattern: "Three lanes",
  templateName: "three-lane-partition",
  title: "Partition Array According to Given Pivot",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Two groups", text: "Use only below and not below." },
    { name: "In place", text: "Use the in-place three-way partition with swaps." },
  ],
  patterns: [
    { name: "Stable buckets", text: "Append to one of three lists in order." },
    { name: "Join", text: "Concatenate the lists." },
  ],
};
