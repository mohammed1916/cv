// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pass prefix and suffix method: a left sweep stores the product of everything before each index,
// then a right sweep multiplies in the product of everything after it.

const SIMILAR = [
  { number: 152, title: 'Maximum Product Subarray', relation: 'variation_of', pattern: 'keep running products from both signs, since a negative value can flip the best result' },
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'precompute a best-so-far value from the left and from the right, then combine the two sweeps' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'build running prefix values in one pass and look up what each index needs' },
];

const CODE = `def product_except_self(nums):
    n = len(nums)
    output = [1] * n
    prefix = 1
    for i in range(n):
        output[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        output[i] *= suffix
        suffix *= nums[i]
    return output
`;

export const template = {
  category: 'Prefix and suffix',
  pattern: 'Left pass and right pass combined in O(n)',
  templateName: 'prefix-suffix-two-pass',
  title: 'Product of array except self',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Swap the combining operation (sum, maximum, XOR) and the identity value that starts each sweep; the two-sweep shape stays the same.' },
    { name: 'Output rule', text: 'Return the per-index results, or only a single aggregate of them, by keeping or discarding the output array.' },
    { name: 'Zeros and special values', text: 'Track counts of zeros or sign changes alongside the running value when division is off the table or values can cancel out.' },
  ],
  patterns: [
    { name: 'Sweep twice, keep one side each time', text: 'The first sweep stores everything to the left of each index and the second sweep adds everything to the right, so no index is read twice.' },
    { name: 'Start from the identity', text: 'Each running value begins at the identity of the operation, so the first and last positions need no special case.' },
    { name: 'Avoid division', text: 'Building each answer from prefix and suffix values avoids dividing by the element itself, which breaks when that element is zero.' },
  ],
};
