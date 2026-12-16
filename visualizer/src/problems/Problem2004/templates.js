// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Cheapest-first prefix under a budget.
const CODE = `def seniors_and_juniors(candidates, budget=70000):
    seniors = sorted((c for c in candidates if c["experience"] == "Senior"),
                     key=lambda c: (c["salary"], c["employee_id"]))
    total = 0
    hired_seniors = 0
    for c in seniors:                  # cheapest seniors first
        if total + c["salary"] > budget:
            break
        total += c["salary"]
        hired_seniors += 1
    juniors = sorted((c for c in candidates if c["experience"] == "Junior"),
                     key=lambda c: (c["salary"], c["employee_id"]))
    hired_juniors = 0
    for c in juniors:                  # the rest of the budget goes to juniors
        if total + c["salary"] > budget:
            break
        total += c["salary"]
        hired_juniors += 1
    return hired_seniors, hired_juniors
`;

export const template = {
  category: 'Greedy',
  pattern: 'Cheapest-first prefix under a budget',
  templateName: 'budget-prefix-by-group',
  title: 'Hire the most candidates from two groups under one budget',
  similarProblems: [
    { number: 2010, title: 'The Number of Seniors and Juniors to Join the Company II', relation: 'variation_of', pattern: 'sort by salary, then take the largest prefix that fits a running budget' },
    { number: 1833, title: 'Maximum Ice Cream Bars', relation: 'similar_to', pattern: 'sort by cost, then buy cheapest first until the money runs out' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Order of groups', text: 'Serve the group with priority first; the leftover budget goes to the other group.' },
    { name: 'Tie break', text: 'Sort by the stated id after salary so equal salaries have a fixed order.' },
    { name: 'Objective', text: 'If the goal is value rather than count, sort by a different key.' },
  ],
  patterns: [
    { name: 'Cheapest first', text: 'Taking the smallest costs first gives the largest count for a fixed budget.' },
    { name: 'Stop at overflow', text: 'Once one candidate does not fit, the later ones are more expensive, so the walk ends.' },
    { name: 'Leftover flows on', text: 'The unspent part of the budget carries to the next group.' },
  ],
};
