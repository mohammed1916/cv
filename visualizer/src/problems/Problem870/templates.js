// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "match sorted items greedily" },
  { number: 826, title: "Most Profit Assigning Work", relation: 'similar_to', pattern: "sort and sweep with a pointer" },
  { number: 1855, title: "Maximum Distance Between a Pair of Values", relation: 'similar_to', pattern: "two pointers over sorted arrays" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort and match",
  templateName: "advantage-shuffle",
  title: "Advantage Shuffle",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Order restore", text: "Keep original indices to place answers back." },
    { name: "Win rule", text: "Strictly greater here; change for other comparisons." },
  ],
  patterns: [
    { name: "Sort both sides", text: "Match smallest wins first." },
    { name: "Sacrifice", text: "Spend a weak value against the strongest opponent when no win exists." },
  ],
};
