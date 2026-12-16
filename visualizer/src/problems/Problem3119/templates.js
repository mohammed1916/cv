// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Repair the cheapest stretches first, and spend any leftover budget on part of the next stretch.

const SIMILAR = [
  { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'greedy with a budget of time' },
  { number: 1648, title: 'Sell Diminishing-Valued Colored Balls', relation: 'similar_to', pattern: 'greedy on the largest values' },
  { number: 871, title: 'Minimum Number of Refueling Stops', relation: 'similar_to', pattern: 'greedy choice under a budget' },
];

const CODE = `runs = sorted(run_lengths(road), key=lambda length: length)  # shortest stretches first
repaired = 0
for length in runs:
    if budget >= length:
        budget -= length
        repaired += length
    else:
        repaired += budget          # partial repair with the rest of the budget
        break
return repaired
`;

export const template = {
  category: 'Greedy',
  pattern: 'Repair cheap runs first',
  templateName: 'cheap-runs-greedy',
  title: 'Maximum Number of Potholes That Can Be Fixed',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Budget', text: 'Change budget to change how much road can be fixed.' },
    { name: 'Runs', text: 'Each run of potholes is one stretch.' },
    { name: 'Partial fix', text: 'The last run can be fixed only in part.' },
  ],
  patterns: [
    { name: 'Greedy by cost', text: 'Cheap stretches give the most potholes per unit.' },
    { name: 'Partial last step', text: 'The budget left after the loop goes to one run.' },
    { name: 'Sorted order', text: 'One sort gives the whole plan.' },
  ],
};
