// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the running position: track the ant's offset and count returns to zero.

const SIMILAR = [
  { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'track a running position and test for zero' },
];

const CODE = `def return_count(steps):
    pos = 0
    returns = 0
    for s in steps:
        pos += s              # each step moves by its signed length
        if pos == 0:
            returns += 1
    return returns
`;

export const template = {
  category: 'Simulation',
  pattern: 'Running position',
  templateName: 'running-position-count',
  title: 'Ant on the boundary',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary', text: 'Change the test when the ant is counted only on a boundary crossing.' },
    { name: 'Step rule', text: 'Change how each step adds to the position.' },
  ],
  patterns: [
    { name: 'Prefix sum', text: 'A running sum gives the position after every step.' },
    { name: 'Zero test', text: 'Counting returns to zero is one comparison per step.' },
  ],
};
