// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the numbers, builds prefix sums, and for each query binary searches the longest prefix whose sum stays within the limit.

const SIMILAR = [
  { number: 1498, title: 'Number of Subsequences That Satisfy the Given Sum Condition', relation: 'similar_to', pattern: 'sort, then two pointers or binary search on a sum bound' },
  { number: 1458, title: 'Max Dot Product of Two Subsequences', relation: 'similar_to', pattern: 'sorted order with prefix structure' },
];

const CODE = `function answerQueries(nums, queries) {
  const sorted = [...nums].sort((a, b) => a - b)
  const prefix = [0]
  for (const value of sorted) prefix.push(prefix[prefix.length - 1] + value)
  return queries.map(limit => {
    let lo = 0
    let hi = sorted.length
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (prefix[mid] <= limit) lo = mid
      else hi = mid - 1
    }
    return lo
  })
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sorted prefix sums with binary search',
  templateName: 'sorted-prefix-binary-search',
  title: 'Longest subsequence with limited sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query value', text: 'Each query is a separate limit; the same prefix array answers all of them.' },
    { name: 'Equal limit', text: 'A prefix sum equal to the limit counts, so the comparison is <=.' },
    { name: 'Unsorted input', text: 'Sorting first is what makes the smallest elements form the longest prefix.' },
  ],
  patterns: [
    { name: 'Sort then prefix', text: 'Taking the smallest values first maximises the count within a sum limit.' },
    { name: 'Binary search on length', text: 'The prefix sums increase, so the largest valid length is found by search.' },
    { name: 'Reuse across queries', text: 'The prefix array is built once and reused for every query.' },
  ],
};
