// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count of subarrays by remainder: each block's product modulo k gives one of k buckets.

const SIMILAR = [
  { number: 1915, title: 'Number of Wonderful Substrings', relation: 'similar_to', pattern: 'count substrings by a state value' },
  { number: 2588, title: 'Count the Number of Beautiful Subarrays', relation: 'similar_to', pattern: 'prefix states counted with a map' },
];

const CODE = `def x_value_counts(nums, k):
    # for each remainder x below k, count subarrays whose product leaves remainder x
    counts = [0] * k
    n = len(nums)
    for i in range(n):
        prod = 1
        for j in range(i, n):
            prod = (prod * nums[j]) % k
            counts[prod] += 1
    return counts
`;

export const template = {
  category: 'Array',
  pattern: 'Count by remainder bucket',
  templateName: 'remainder-bucket-count',
  title: 'Count subarrays by product remainder',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Change k for a different number of buckets.' },
    { name: 'Operation', text: 'Change the product to a sum when the combine step differs.' },
    { name: 'Subarray limit', text: 'Limit the inner loop when subarrays have a maximum length.' },
  ],
  patterns: [
    { name: 'Bucket per state', text: 'Each subarray adds one to the bucket of its remainder.' },
    { name: 'Extend the end', text: 'Each start extends its subarray one element at a time.' },
  ],
};
