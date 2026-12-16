// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix DP with a sliding window.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix DP with a sliding window',
  templateName: 'delivering-boxes-from-storage-to-ports',
  title: 'Delivering Boxes from Storage to Ports',
  similarProblems: [
    { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'general_pattern', pattern: 'cut a sequence into runs' },
    { number: 1425, title: 'Constrained Subsequence Sum', relation: 'general_pattern', pattern: 'DP with a monotonic deque' },
    { number: 1696, title: 'Jump Game VI', relation: 'general_pattern', pattern: 'sliding window maximum on a DP table' },
  ],
  code: python,
  commonChanges: [
    { name: 'Faster version', text: 'Use a monotonic deque to find the best earlier cut in constant time.' },
    { name: 'Capacity', text: 'Change the limit on boxes or weight per trip.' },
    { name: 'Cost of a trip', text: 'Modify the cost to count something else than port changes.' },
  ],
  patterns: [
    { name: 'Prefix cost', text: 'dp[i] is the least number of trips for the first i boxes.' },
    { name: 'Port changes', text: 'A trip costs two plus one for each change of port along its boxes.' },
    { name: 'Window of valid starts', text: 'The first box of a trip must keep the load and count within limits.' },
  ],
};
