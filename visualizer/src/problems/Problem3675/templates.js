// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template computes the forward distance to a target letter for each letter, then takes the largest.

const SIMILAR = [
  { number: 2516, title: 'Take K of Each Character From Left and Right', relation: 'similar_to', pattern: 'counts of letters needed from each end' },
  { number: 1839, title: 'Longest Substring Of All Vowels in Order', relation: 'similar_to', pattern: 'one scan over letters in cyclic order' },
];

const CODE = `def min_operations_to_transform(s):
    worst = 0
    for ch in set(s):
        # steps forward from ch to 'a', wrapping around the alphabet
        steps = (ord("a") - ord(ch)) % 26
        worst = max(worst, steps)
    return worst
`;

export const template = {
  category: 'Strings',
  pattern: 'Cyclic distance to a target letter',
  templateName: 'cyclic-letter-distance',
  title: 'Minimum operations to transform string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target letter when the goal is a different letter.' },
    { name: 'Direction', text: 'Count backward steps instead when only backward moves are allowed.' },
  ],
  patterns: [
    { name: 'Per letter', text: 'Each letter needs its own steps, and the slowest one decides the answer.' },
    { name: 'Wrap around', text: 'The modulo handles the alphabet as a cycle.' },
  ],
};
