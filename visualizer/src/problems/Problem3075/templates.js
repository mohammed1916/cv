// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted greedy: take the largest values first and lower each by its position.

const SIMILAR = [
  { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'sort, then greedily adjust the best candidates' },
];

const CODE = `def max_happiness(happiness, k):
    values = sorted(happiness, reverse=True)
    total = 0
    for i in range(k):
        total += max(values[i] - i, 0)   # each pick loses one per turn already passed
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted values with a position penalty',
  templateName: 'sorted-penalty-greedy',
  title: 'Maximize happiness of selected children',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Penalty', text: 'Change the per-turn decrease to the rule in the statement.' },
    { name: 'Floor', text: 'Remove the zero floor when values may go negative.' },
  ],
  patterns: [
    { name: 'Largest first', text: 'Picking the largest values first maximises the total.' },
    { name: 'Position penalty', text: 'Later picks lose more, so the subtraction uses the pick index.' },
  ],
};
