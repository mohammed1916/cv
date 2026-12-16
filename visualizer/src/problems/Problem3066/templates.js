// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly combine the two largest values' },
    { number: 3065, title: 'Minimum Operations to Exceed Threshold Value I', relation: 'variation_of', pattern: 'simpler version that removes the smallest' },
    { number: 1167, title: 'Minimum Cost to Connect Sticks', relation: 'similar_to', pattern: 'combine the two smallest each time' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Merge formula', text: 'Changing the combined value, such as a plain sum, changes how fast values grow.' },
    { name: 'Max-heap', text: 'Combining the largest instead needs a max-heap or negated values.' },
  ],
  patterns: [
    { name: 'Min-heap', text: 'The two smallest values are always at the top.' },
    { name: 'Stop when safe', text: 'Stop once the smallest value reaches the threshold.' },
  ],
};
