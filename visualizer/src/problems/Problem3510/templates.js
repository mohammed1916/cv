// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a simulation: repeatedly merge the adjacent pair with the smallest sum, leftmost on ties.

const SIMILAR = [
  { number: 88, title: 'Merge Sorted Array', relation: 'similar_to', pattern: 'merge positions in order and track the result' },
  { number: 2357, title: 'Make Array Zero by Subtracting Equal Amounts', relation: 'similar_to', pattern: 'repeated passes over a list until a condition holds' },
];

const CODE = `def min_pair_removals(nums):
    arr = list(nums)
    count = 0

    def sorted_now(a):
        return all(a[i] <= a[i + 1] for i in range(len(a) - 1))

    while not sorted_now(arr):
        best = min(range(len(arr) - 1), key=lambda i: (arr[i] + arr[i + 1], i))
        arr[best:best + 2] = [arr[best] + arr[best + 1]]
        count += 1
    return count
`;

export const template = {
  category: 'Simulation',
  pattern: 'Merge the smallest adjacent sum',
  templateName: 'merge-smallest-pair',
  title: 'Merges until the array never decreases',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Merge rule', text: 'Change the pick rule when a different pair should merge.' },
    { name: 'Stop rule', text: 'Change the sorted check when the target order differs.' },
    { name: 'Tie break', text: 'Keep the leftmost choice on ties so the result is fixed.' },
  ],
  patterns: [
    { name: 'Greedy merge', text: 'Each step removes the smallest local sum, which is easy to check.' },
    { name: 'Repeat until done', text: 'The loop stops when the array has no decreases.' },
  ],
};
