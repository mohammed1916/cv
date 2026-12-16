// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Prefix split cost.
import { python } from './algorithm';

const SIMILAR = [
  { number: 926, title: "Flip String to Monotone Increasing", relation: 'similar_to', pattern: "best split of a binary string" },
  { number: 2483, title: "Minimum Penalty for a Shop", relation: 'similar_to', pattern: "cost at each split point" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Prefix split cost",
  templateName: 'problem1653-main',
  title: "Minimum Deletions to Make String Balanced",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cost per split", text: "Change deleting to flipping to give a similar split cost." },
    { name: "Single pass", text: "Track the count of b to decide at each a." },
  ],
  patterns: [
    { name: "Split point", text: "Choose where a becomes b." },
    { name: "Running counts", text: "Count b before and a after." },
  ],
};
