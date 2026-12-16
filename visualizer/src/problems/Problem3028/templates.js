// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'track a running position and test for zero' },
    { number: 1732, title: 'Find the Highest Altitude', relation: 'similar_to', pattern: 'running sum over a list of steps' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Count passes', text: 'To count crossings instead of landings, test the sign change between steps.' },
    { name: 'Two dimensions', text: 'On a grid, keep a pair of coordinates and test for the origin.' },
  ],
  patterns: [
    { name: 'Prefix sum', text: 'The position after each step is the prefix sum so far.' },
    { name: 'Count zeros', text: 'Add one each time the prefix sum equals zero.' },
  ],
};
