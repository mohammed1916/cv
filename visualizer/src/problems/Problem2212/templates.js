// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: "Subsets", relation: 'similar_to', pattern: "enumerate every subset" },
  { number: 416, title: "Partition Equal Subset Sum", relation: 'similar_to', pattern: "choose items under a budget" },
  { number: 494, title: "Target Sum", relation: 'similar_to', pattern: "choose a sign or take for each item" },
];

export const template = {
  category: "Backtracking",
  pattern: "Subset search over sections",
  templateName: "maximum-points-in-an-archery-competition",
  title: "Maximum Points in an Archery Competition",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More sections", text: "More sections need dynamic programming instead of full enumeration." },
    { name: "Tie rules", text: "Change how ties are paid to change the cost of a section." },
  ],
  patterns: [
    { name: "Bitmask", text: "Each mask says which sections to win." },
    { name: "Cost plus one", text: "Winning a section costs one more arrow than the rival spent." },
  ],
};
