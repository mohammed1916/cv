// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the ordered-visit sum: sort the floors and add the first-visit time of each requested floor.

const SIMILAR = [
  { number: 1229, title: 'Meeting Scheduler', relation: 'similar_to', pattern: 'ordered times with a running clock' },
  { number: 2402, title: 'Meeting Rooms III', relation: 'similar_to', pattern: 'track which slot is used next' },
];

const CODE = `def least_first_visit_total(start, floors):
    points = sorted(set([start] + floors))
    total = 0
    time = 0
    pos = start
    for f in floors:
        total += abs(f - pos)
        pos = f
    return total
`;

export const template = {
  category: 'Simulation',
  pattern: 'Ordered first visits',
  templateName: 'first-visit-sum',
  title: 'Least total of first-visit times',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Order', text: 'Visit floors in sorted order instead of input order when the task requires it.' },
    { name: 'Weight', text: 'Multiply each distance by a weight for the floor.' },
    { name: 'Start', text: 'Begin the walk from a different floor.' },
  ],
  patterns: [
    { name: 'Sorted floors', text: 'Sorting gives a clear visiting order.' },
    { name: 'Running time', text: 'Keep the time as the walk moves.' },
    { name: 'Distinct points', text: 'Remove duplicate floors before the walk.' },
  ],
};
