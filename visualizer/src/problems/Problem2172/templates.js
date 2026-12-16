// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Place the numbers into slots of two each to maximise the sum of the number AND the slot index.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1879, title: "Minimum XOR Sum of Two Arrays", relation: 'similar_to', pattern: "bitmask assignment" },
  { number: 698, title: "Partition to K Equal Sum Subsets", relation: 'similar_to', pattern: "bitmask grouping" },
  { number: 1125, title: "Smallest Sufficient Team", relation: 'similar_to', pattern: "mask dynamic programming" },
];

export const template = {
  category: "Bitmask dynamic programming",
  pattern: "Mask of used positions",
  templateName: "slot-mask-dp",
  title: "Maximum AND Sum of Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different value", text: "Replace AND with another pair score." },
    { name: "More per slot", text: "Use base three or higher masks." },
  ],
  patterns: [
    { name: "Mask per slot", text: "Track how many places in each slot are taken." },
    { name: "Place next number", text: "Try each open place for the next number." },
  ],
};
