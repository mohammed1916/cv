// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix-sum recurrence over a pipeline: each step's start depends on the wizard that is busiest.

const SIMILAR = [
  { number: 1334, title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', relation: 'similar_to', pattern: 'a recurrence over steps with a running maximum' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'a sweep over ordered events with a running total' },
];

const CODE = `def min_time_to_brew(skill, mana):
    # skill[i] and mana[j] define the work; each potion starts after the previous one finishes
    n, m = len(skill), len(mana)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + skill[i]
    start = 0
    for j in range(1, m):
        best = max(prefix[i + 1] * mana[j - 1] - prefix[i] * mana[j] for i in range(n))
        start += best
    return start + sum(skill[i] * mana[-1] for i in range(n))
`;

export const template = {
  category: 'Prefix Sum',
  pattern: 'Recurrence with prefix sums',
  templateName: 'prefix-recurrence-start',
  title: 'Earliest finish time for a chain of potions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Workers', text: 'Change the number of workers by changing the range of the max.' },
    { name: 'Cost term', text: 'Change the cost difference when work is measured differently.' },
    { name: 'Output', text: 'Return the finish time of the last step only.' },
  ],
  patterns: [
    { name: 'Prefix totals', text: 'Prefix sums give each block of work in constant time.' },
    { name: 'Max over workers', text: 'The start of each step waits for the slowest worker.' },
  ],
};
