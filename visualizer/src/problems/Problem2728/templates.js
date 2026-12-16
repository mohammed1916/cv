// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'walk a circular route once, wrapping the index with a remainder' },
  { number: 457, title: 'Circular Array Loop', relation: 'similar_to', pattern: 'move around a circular array with modular indexes' },
];

const CODE = `def count_houses(street, start):
    n = len(street)
    count = 0
    for step in range(n):
        if street[(start + step) % n] == 1:    # the modulus wraps around the circle
            count += 1
    return count
`;

export const template = {
  category: 'Arrays',
  pattern: 'Circular walk with a modulus',
  templateName: 'circular-walk-count',
  title: 'Count houses on a circular street from a starting house',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Stop early', text: 'Stop at a stated distance instead of a full loop.' },
    { name: 'Direction', text: 'Walk backwards by subtracting the step.' },
    { name: 'Count a different mark', text: 'Change the value tested in the loop.' },
  ],
  patterns: [
    { name: 'Wrap with modulus', text: 'The index returns to zero after the last position.' },
    { name: 'Each position once', text: 'One lap touches every house exactly once.' },
    { name: 'Tally as you go', text: 'The count is built during the single walk.' },
  ],
};
