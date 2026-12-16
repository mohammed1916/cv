// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Heap by expiry.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1353, title: "Maximum Number of Events That Can Be Attended", relation: 'similar_to', pattern: "earliest deadline first" },
  { number: 1642, title: "Furthest Building You Can Reach", relation: 'similar_to', pattern: "heap based greedy" },
];

export const template = {
  category: "Heap",
  pattern: "Heap by expiry",
  templateName: 'problem1705-main',
  title: "Maximum Number of Eaten Apples",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Priority", text: "Order by expiry date." },
    { name: "Daily limit", text: "Change one apple a day to k." },
  ],
  patterns: [
    { name: "Earliest deadline first", text: "Eat what will expire first." },
    { name: "Discard expired", text: "Pop expired batches." },
  ],
};
