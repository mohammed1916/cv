// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bottom-up DP method: each state is the cheapest total so far, built from the two states just below it.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'variation_of', pattern: 'the same two-back recurrence, but each step adds a count instead of a cost' },
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'each state takes the better of skipping the last item or using it with the item two back' },
  { number: 213, title: 'House Robber II', relation: 'similar_to', pattern: 'a circular version of the same two-back recurrence, solved by running it on two shortened ranges' },
];

const CODE = `def min_cost_climbing_stairs(cost):
    n = len(cost)
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
    return dp[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Bottom-up DP over the two previous states',
  templateName: 'two-back-dp-table',
  title: 'Min cost climbing stairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step sizes', text: 'If the climber may jump up to k steps, take the minimum over the last k states instead of the last two; the table and loop stay the same.' },
    { name: 'Combine rule', text: 'Replace the sum with a product, maximum or count to change what each state means; the table fills in the same order.' },
    { name: 'Starting points', text: 'Change the base states at the start of the table when the first step or first two steps have a different rule.' },
  ],
  patterns: [
    { name: 'Table from the bottom', text: 'Each state depends only on earlier states, so filling the table in increasing index order means every value is ready when it is needed.' },
    { name: 'Cost on the way out', text: 'A step is charged when the climber leaves it, so the candidate from a state adds the cost of that state to its own total.' },
    { name: 'Answer one past the end', text: 'The target is the position after the last element, so the answer is read from the final slot of the table.' },
  ],
};
