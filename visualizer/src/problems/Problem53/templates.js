// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass running-sum method: keep the best segment sum that ends at each position, restarting when the running sum turns negative.

const SIMILAR = [
  { number: 152, title: 'Maximum Product Subarray', relation: 'variation_of', pattern: 'track both the largest and smallest running product, since a negative value can swap them' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'variation_of', pattern: 'combine the normal best segment with the total minus the minimum segment' },
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'a running value is compared with the best result seen so far in one pass' },
];

const CODE = `def max_sub_array(nums):
    best = nums[0]
    current = 0
    for n in nums:
        if current < 0:
            current = 0
        current += n
        best = max(best, current)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Running segment sum with restart',
  templateName: 'kadane-running-sum',
  title: 'Maximum subarray',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Return the segment', text: 'Also store the start and end indices whenever best improves; the scan logic stays the same and only the bookkeeping grows.' },
    { name: 'Product instead of sum', text: 'Track a running maximum and minimum, because a negative value can turn the smallest product into the largest one.' },
    { name: 'Circular array', text: 'Run the same scan for the best segment and for the minimum segment, then take the larger of the normal result and the total minus the minimum.' },
  ],
  patterns: [
    { name: 'Restart on negative', text: 'A running sum below zero can only lower the next segment, so it is discarded and the scan starts a new segment at the current value.' },
    { name: 'Best so far', text: 'The answer is the largest running sum seen at any position, so one variable is updated after each step.' },
    { name: 'One pass, constant space', text: 'Each value is read once and only two numbers are kept, so the scan runs in linear time with constant extra space.' },
  ],
};
