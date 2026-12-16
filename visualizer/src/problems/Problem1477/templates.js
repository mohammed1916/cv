// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix sums with best window so far.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Prefix sums with best window so far',
  templateName: 'find-two-non-overlapping-sub-arrays-each-with-target-sum',
  title: 'Find Two Non-overlapping Sub-arrays Each With Target Sum',
  similarProblems: [
    { number: 1031, title: 'Maximum Sum of Two Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'two disjoint windows, one scanned before the other' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'general_pattern', pattern: 'prefix sums with a lookup for the earlier prefix' },
    { number: 209, title: 'Minimum Size Subarray Sum', relation: 'general_pattern', pattern: 'shortest window meeting a sum condition' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest not shortest', text: 'Store the best total length or sum so far in place of the shortest length.' },
    { name: 'Three windows', text: 'Add one more array of bests and combine a prefix, a middle and a suffix.' },
    { name: 'Negative numbers', text: 'Use a hash of prefix sums instead of a sliding window, since the sum is no longer monotone.' },
  ],
  patterns: [
    { name: 'Best ending before i', text: 'Keep, for every position, the shortest target window that ends at or before it.' },
    { name: 'Pair with the earlier best', text: 'When a window ends at i, add its length to the best that ended before it started.' },
    { name: 'Skip when impossible', text: 'If no earlier window exists, leave the answer unchanged for that step.' },
  ],
};
