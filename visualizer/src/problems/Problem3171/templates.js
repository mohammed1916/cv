// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding OR window: for each right end, keep the OR of each left end and track the closest value to k.

const SIMILAR = [
  { number: 1521, title: 'Find a Value of a Mysterious Function Closest to Target', relation: 'similar_to', pattern: 'keep the distinct bitwise results of subarrays ending at each index' },
];

const CODE = `def closest_subarray_and(nums, k):
    best = float("inf")
    ors = []                          # distinct AND values of subarrays ending here
    for v in nums:
        ors = list({x & v for x in ors} | {v})
        for x in ors:
            best = min(best, abs(x - k))
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Distinct bitwise results per end',
  templateName: 'distinct-bitwise-ends',
  title: 'Find subarray with bitwise OR closest to k',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operator', text: 'Use AND or XOR when the question changes the bitwise operator.' },
    { name: 'Target', text: 'Change the distance measure when the target is a range.' },
  ],
  patterns: [
    { name: 'Few distinct values', text: 'Bitwise results change only a few times, so the set stays small.' },
    { name: 'Carry forward', text: 'Each end extends the distinct results of the previous end.' },
  ],
};
