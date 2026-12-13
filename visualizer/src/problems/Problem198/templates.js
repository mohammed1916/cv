// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rolling take-or-skip dynamic programming method: keep the best total for the last two positions and update them in one pass.

const SIMILAR = [
  { number: 213, title: 'House Robber II', relation: 'variation_of', pattern: 'the houses form a circle, so run the same rolling rule twice, once without the first house and once without the last' },
  { number: 337, title: 'House Robber III', relation: 'variation_of', pattern: 'the houses form a binary tree, so each node returns a pair of best totals: with it and without it' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'the answer at each step depends only on the two previous steps, so two rolling variables are enough' },
];

const CODE = `def rob(nums):
    prev2 = 0
    prev1 = 0
    for money in nums:
        take = prev2 + money
        skip = prev1
        curr = max(take, skip)
        prev2 = prev1
        prev1 = curr
    return prev1
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Rolling take-or-skip over a sequence',
  templateName: 'rolling-take-or-skip-dp',
  title: 'House robber',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Adjacency rule', text: 'Change which positions may be chosen together (for example, no two within distance k) and the take step reads the matching earlier state instead of only two back.' },
    { name: 'Objective', text: 'Replace max with min, or with a count of ways, and the same rolling update applies to the new objective.' },
    { name: 'Circular or bounded input', text: 'When the first and last positions are linked, run the rolling rule on two shortened arrays and keep the larger result.' },
  ],
  patterns: [
    { name: 'Two states are enough', text: 'The best answer for position i depends only on the best answers for positions i-1 and i-2, so older values can be discarded.' },
    { name: 'Take uses the older state', text: 'Taking the current item is allowed only with the best total two positions back, which enforces the no-adjacent rule.' },
    { name: 'Update in the right order', text: 'Compute the new best from the old states before shifting them, so each value is read before it is overwritten.' },
  ],
};
