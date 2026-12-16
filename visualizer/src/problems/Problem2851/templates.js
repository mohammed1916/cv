// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each operation moves a suffix to the front; counting only whether a step lands on the target gives a two-value recurrence.

const SIMILAR = [
  { number: 2375, title: 'Construct Smallest Number From DI String', relation: 'similar_to', pattern: 'count moves on a string' },
  { number: 796, title: 'Rotate String', relation: 'similar_to', pattern: 'rotations of a string' },
  { number: 1392, title: 'Longest Happy Prefix', relation: 'similar_to', pattern: 'prefix matches inside a string' },
];

const CODE = `if t not in (s + s): return 0             # t must be a rotation of s
same = ways_back_to_t_in(k)               # two states: on t, or not on t
...
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-state recurrence over rotations',
  templateName: 'rotation-two-state',
  title: 'String Transformation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length', text: 'Long strings need a recurrence rather than search.' },
    { name: 'Target', text: 'Only the target arrangement counts.' },
    { name: 'Steps', text: 'The number of operations is given by the rule.' },
  ],
  patterns: [
    { name: 'Two states', text: 'Each step is on the target or off it.' },
    { name: 'Rotation check', text: 'The target appears in the doubled string.' },
    { name: 'Recurrence', text: 'Two values fill in each step.' },
  ],
};
