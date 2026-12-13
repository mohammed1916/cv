// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass running max and min method: keep both the largest and smallest product that ends at each index, because a negative value swaps their roles.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'a running best that ends at each index, extended or restarted one value at a time' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'track a running maximum and minimum together to cover both kinds of segment' },
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'similar_to', pattern: 'carry a running extreme value forward and record the best result seen so far' },
];

const CODE = `def max_product(nums):
    cur_max = cur_min = best = nums[0]
    for num in nums[1:]:
        candidates = (num, cur_max * num, cur_min * num)
        cur_max = max(candidates)
        cur_min = min(candidates)
        best = max(best, cur_max)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Running max and min in one pass',
  templateName: 'running-max-min',
  title: 'Maximum product subarray',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Candidate set', text: 'Change which values extend the running pair, such as adding a restart term, and the same max and min update still holds.' },
    { name: 'Return value', text: 'Return the best value, the index where it ends, or the segment itself; the running pair stays the same and only what is recorded changes.' },
    { name: 'Zero handling', text: 'A zero makes every product through it 0, so the running pair can be reset to the next value when a fresh segment must start.' },
  ],
  patterns: [
    { name: 'Keep both extremes', text: 'The smallest product can become the largest after a negative value, so the algorithm tracks a minimum alongside the maximum.' },
    { name: 'Extend, then compare', text: 'Each new value produces a small set of candidates, and the max and min are chosen from that set before the answer is updated.' },
    { name: 'Record after updating', text: 'The best answer is updated only after the running pair for the current index is final, so every segment ending there is counted.' },
  ],
};
