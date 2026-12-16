// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy pick: sort by the cost of each item, then take the cheapest items that fit the budget.

const SIMILAR = [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort both sides and take the first fit greedily' },
];

const CODE = `def maximize_items(costs, budget):
    taken = 0
    for cost in sorted(costs):       # cheapest items first keep the most items
        if cost > budget:
            break
        budget -= cost
        taken += 1
    return taken
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort then take the cheapest',
  templateName: 'sorted-greedy-take',
  title: 'Maximize items',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sort key', text: 'Change the sort key to the value the question ranks by.' },
    { name: 'Budget', text: 'Change the budget test when the limit is per group instead of total.' },
  ],
  patterns: [
    { name: 'Greedy by cost', text: 'Taking cheaper items first maximises the count under one budget.' },
    { name: 'Stop on first miss', text: 'After sorting, the first item that does not fit ends the loop.' },
  ],
};
