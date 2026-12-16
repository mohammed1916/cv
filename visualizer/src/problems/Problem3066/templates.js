// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the min-heap combine: repeatedly merge the two smallest values until all meet the threshold.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly combine the two largest values with a heap' },
];

const CODE = `import heapq

def min_operations(nums, k):
    heapq.heapify(nums)
    ops = 0
    while nums and nums[0] < k:
        x = heapq.heappop(nums)
        y = heapq.heappop(nums)
        heapq.heappush(nums, min(x, y) * 2 + max(x, y))   # merge the two smallest
        ops += 1
    return ops
`;

export const template = {
  category: 'Heaps',
  pattern: 'Repeatedly combine the two smallest',
  templateName: 'min-heap-combine',
  title: 'Minimum operations to exceed threshold value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Combine rule', text: 'Change the formula that merges the two smallest values.' },
    { name: 'Stop rule', text: 'Change the stop test when the goal is a different bound.' },
  ],
  patterns: [
    { name: 'Min-heap', text: 'The heap always gives the two values that matter next.' },
    { name: 'Loop until done', text: 'Each merge reduces the count of values below the threshold.' },
  ],
};
