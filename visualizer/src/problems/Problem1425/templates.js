// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Window maximum over a DP array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 239, title: "Sliding Window Maximum", relation: 'similar_to', pattern: "a deque holding the window maximum" },
  { number: 1696, title: "Jump Game VI", relation: 'similar_to', pattern: "DP value taken from the best of the last k cells" },
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "best sum ending at each index" },
];

export const template = {
  category: "Monotonic queue",
  pattern: "Window maximum over a DP array",
  templateName: "window-max-dp",
  title: "Constrained Subsequence Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Window width", text: "Change the queue expiry rule to match the allowed gap." },
    { name: "Minimum instead", text: "Flip the queue order to keep the smallest value for a cost DP." },
  ],
  patterns: [
    { name: "Deque of candidates", text: "Drop weaker candidates from the back so the front is the best." },
    { name: "Expire the front", text: "Pop indices that have slid out of the window." },
  ],
};
