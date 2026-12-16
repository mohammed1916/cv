// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template extends each start index and stops once the multiple-of-p count exceeds k, keeping distinct subarrays in a set.

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'count subarrays by a running count of special elements' },
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'extend a window and stop when the limit is passed' },
];

const CODE = `function countDistinct(nums, k, p) {
  const seen = new Set()
  for (let i = 0; i < nums.length; i++) {
    let divisible = 0
    for (let j = i; j < nums.length; j++) {
      if (nums[j] % p === 0) divisible++
      if (divisible > k) break
      seen.add(nums.slice(i, j + 1).join(','))
    }
  }
  return seen.size
}`;

export const template = {
  category: 'Array',
  pattern: 'Bounded extension with a distinct set',
  templateName: 'bounded-extend-distinct',
  title: 'K divisible elements subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisor rule', text: 'Change the divisibility test to match the element rule.' },
    { name: 'Limit k', text: 'Stop an extension as soon as the count is larger than k; later ends only add more.' },
    { name: 'Distinct meaning', text: 'Subarrays are compared by their values, so the set key is the value sequence.' },
  ],
  patterns: [
    { name: 'Early break', text: 'Once a subarray has too many divisible values, every longer one from the same start also fails.' },
    { name: 'Set of sequences', text: 'Equal value sequences from different positions count once.' },
    { name: 'Small input bound', text: 'The visualization caps the length, so the nested scan stays small.' },
  ],
};
