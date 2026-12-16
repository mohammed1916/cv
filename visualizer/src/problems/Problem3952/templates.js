// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-state DP: track the best total with the index covered and the best with it still open.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'two running states: take or skip' },
  { number: 213, title: 'House Robber II', relation: 'similar_to', pattern: 'two states on a sequence with a restriction' },
];

const CODE = `def max_covered_value(values):
    NEG = float("-inf")
    covered = 0
    opened = NEG
    for v in values:
        new_covered = max(covered, opened) + 0
        new_opened = max(opened, covered) + v
        covered, opened = max(new_covered, covered), new_opened
    return max(covered, opened)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two running states',
  templateName: 'two-state-running',
  title: 'Maximum total value of covered indices',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gain rule', text: 'Change the value added when an index is covered.' },
    { name: 'Adjacency', text: 'Make the open state depend on the previous index only when the task forbids neighbours.' },
    { name: 'Initial values', text: 'Set the starting states to match an empty prefix.' },
  ],
  patterns: [
    { name: 'Two states', text: 'Each index extends either the covered state or the open state.' },
    { name: 'Running max', text: 'Only the best value so far is needed at each step.' },
    { name: 'Sentinel start', text: 'Use negative infinity for states that cannot start yet.' },
  ],
};
