// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template ranks candidates by salary inside each group, then fills the open seats with the largest fit.

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank within each group by salary' },
  { number: 178, title: 'Rank Scores', relation: 'similar_to', pattern: 'rank rows with a running count' },
];

const CODE = `def hired_candidates(candidates):
    seniors = sorted((c for c in candidates if c[1] == "Senior"), key=lambda c: c[2])
    juniors = sorted((c for c in candidates if c[1] == "Junior"), key=lambda c: c[2])
    budget = 70000
    hired = []
    for _, _, salary in seniors:
        if salary <= budget:
            hired.append(salary)
            budget -= salary
        else:
            break
    for _, _, salary in juniors:
        if salary <= budget:
            hired.append(salary)
            budget -= salary
    return hired
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted fill under a budget',
  templateName: 'sorted-budget-fill',
  title: 'Hire seniors then juniors within a budget',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Priority', text: 'Change the group order, or the cut-off for when a group stops being hired.' },
    { name: 'Budget', text: 'Change the budget value to the statement limit.' },
    { name: 'Output', text: 'Return the ids of hired candidates rather than their salaries.' },
  ],
  patterns: [
    { name: 'Sort by cost', text: 'Cheaper candidates first lets the budget take the most people.' },
    { name: 'Stop on the first skip', text: 'When a group must be taken in order, the first refusal ends that group.' },
  ],
};
