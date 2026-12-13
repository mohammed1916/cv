// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rolling two-value dynamic programming method: keep only the two most recent results and slide them forward.

const SIMILAR = [
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'variation_of', pattern: 'the same two-step recurrence, but each step adds a cost and the answer is a minimum' },
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'each choice depends only on the previous one or two results, so two rolling values suffice' },
  { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'the same sum of the two previous values, computed with a rolling pair' },
];

const CODE = `def climb_stairs(n):
    one, two = 1, 1
    for _ in range(n - 1):
        one, two = one + two, one
    return one
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Rolling two-value recurrence',
  templateName: 'rolling-two-value-dp',
  title: 'Climbing stairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step set', text: 'Change the allowed step sizes and the recurrence sums the results of each allowed previous step; the rolling window grows only if a larger step is allowed.' },
    { name: 'Cost per step', text: 'Add a cost to each state and replace the sum with a minimum or maximum; the two-value window stays the same.' },
    { name: 'Base values', text: 'Change the first two stored values to match the problem; the loop and the final read stay the same.' },
  ],
  patterns: [
    { name: 'Keep only what is needed', text: 'Each result depends only on the last two, so two variables replace a full table and the memory stays constant.' },
    { name: 'Save before overwriting', text: 'The old first value is saved in a temporary variable before the window slides, so the shift uses the correct earlier result.' },
    { name: 'Count by building up', text: 'Small counts are combined into larger counts one index at a time, so the answer for n comes from answers for smaller n.' },
  ],
};
