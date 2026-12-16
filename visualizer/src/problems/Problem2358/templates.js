// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the grades and fills groups greedily: each group takes one more person than the last.

const SIMILAR = [
  { number: 1791, title: 'Find Center of Star Graph', relation: 'similar_to', pattern: 'a count argument over a small structure' },
  { number: 2028, title: 'Find Missing Observations', relation: 'similar_to', pattern: 'split a total into groups of minimum size' },
];

const CODE = `function maxGroups(grades) {
  let left = grades.length
  let size = 1
  let groups = 0
  while (left >= size) {
    left -= size
    size++
    groups++
  }
  return groups
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Grow group sizes by one',
  templateName: 'grow-group-size',
  title: 'Maximum number of groups entering a competition',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group rule', text: 'Each group must be strictly larger than the one before it.' },
    { name: 'Small input', text: 'With very few entries, the first group may be the only group.' },
    { name: 'Counting', text: 'Only the number of entries matters for the group count, not their grades.' },
  ],
  patterns: [
    { name: 'Smallest group first', text: 'Start with the smallest possible group and grow it.' },
    { name: 'Greedy fill', text: 'Taking the smallest valid group at each step gives the most groups.' },
    { name: 'Leftover people', text: 'Anyone not placed in a completed group is simply left out.' },
  ],
};
