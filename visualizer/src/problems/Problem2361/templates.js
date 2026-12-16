// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps two running costs, one per row state (regular or express), and updates both for each column.

const SIMILAR = [
  { number: 746, title: 'Min Cost Climbing Stairs', relation: 'similar_to', pattern: 'two running states updated per step' },
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'keep the best value for each state at each position' },
];

const CODE = `function minimumCosts(regular, express, expressCost) {
  let r = 0
  let e = expressCost
  const costs = []
  for (let i = 0; i < regular.length; i++) {
    const newR = Math.min(r, e) + regular[i]
    const newE = Math.min(e, r + expressCost) + express[i]
    r = newR
    e = newE
    costs.push(Math.min(r, e))
  }
  return costs
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two running states',
  templateName: 'two-state-running-dp',
  title: 'Minimum costs using the two routes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Switch cost', text: 'Switching into the express route pays the extra expressCost; staying on it does not.' },
    { name: 'Start state', text: 'The start can be regular at no cost or express at expressCost.' },
    { name: 'Output', text: 'Each prefix gets its own best cost, so the result is a list.' },
  ],
  patterns: [
    { name: 'Two states', text: 'Each position is either on the regular or on the express route.' },
    { name: 'Best per position', text: 'The cost at each position is the cheaper of the two states.' },
    { name: 'Update in order', text: 'Both new states are computed from the old ones before either is replaced.' },
  ],
};
