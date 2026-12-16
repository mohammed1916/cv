// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shortest-unique-window method: for each start, extend until a value appears exactly once.

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'shortest window that meets a condition' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'window with counts of each value' },
];

const CODE = `from collections import Counter

def shortest_unique_subarray(nums):
    n = len(nums)
    best = n
    for i in range(n):
        counts = Counter()
        for j in range(i, n):
            counts[nums[j]] += 1
            if any(v == 1 for v in counts.values()):
                best = min(best, j - i + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Shortest window with a unique value',
  templateName: 'unique-window-scan',
  title: 'Smallest unique subarray',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Unique rule', text: 'Require every value to appear once, or a fixed number of times.' },
    { name: 'Longest instead', text: 'Replace min with max for the longest window.' },
    { name: 'Counts', text: 'Track counts in a map and update them on each extension.' },
  ],
  patterns: [
    { name: 'Extend from each start', text: 'Each start index tries to grow a window to a valid end.' },
    { name: 'Count table', text: 'Counts show when a value is unique inside the window.' },
    { name: 'Best length', text: 'Keep the minimum length among all valid windows.' },
  ],
};
