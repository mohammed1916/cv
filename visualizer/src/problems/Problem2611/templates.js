// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Give the k cheese types with the largest first-mouse advantage to the first mouse; the rest go to the second.

const SIMILAR = [
  { number: 1029, title: 'Two City Scheduling', relation: 'similar_to', pattern: 'sort by the difference, then assign' },
  { number: 2335, title: 'Minimum Amount of Time to Fill Cups', relation: 'similar_to', pattern: 'greedy on the largest value' },
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'greedy pairing by size' },
];

const CODE = `gap = sorted(range(n), key=lambda i: reward1[i] - reward2[i], reverse=True)
total = 0
for i in range(n):
    total += reward1[i] if i in gap[:k] else reward2[i]
return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Largest gaps go to the first mouse',
  templateName: 'largest-gap-first',
  title: 'Mice and Cheese',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Choice count', text: 'Exactly k cheeses go to the first mouse.' },
    { name: 'Ties', text: 'Equal gaps can be taken in any order.' },
    { name: 'Negative gaps', text: 'Cheeses with a negative gap belong to the second mouse.' },
  ],
  patterns: [
    { name: 'Sort by gap', text: 'The biggest advantage for the first mouse is chosen first.' },
    { name: 'Take k', text: 'Only k cheeses can be eaten by the first mouse.' },
    { name: 'Exchange argument', text: 'Swapping two cheeses never beats the sorted choice.' },
  ],
};
