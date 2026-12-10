// Edge cases for 2086, split by origin. Each one follows the schema:
// { id, title, origin: 'requirements' | 'strategy', strategyId?, tag, derivationTrace, inputExample, description, testCriteria }
// expectedOutput is not stored: it is computed by the solver (definition.build) so it cannot drift from the code.
export const TAGS = ['Bounds', 'Position', 'Bucket', 'Hamster'];

export const REQUIREMENT_CASES = [
  { id: 'req-no-hamsters', title: 'No hamsters', origin: 'requirements', tag: 'Bounds',
    derivationTrace: 'Requirement: every H needs a bucket → zero hamsters need none',
    inputExample: '.....', description: 'With no H in the string there is nothing to feed, so no bucket is placed.',
    testCriteria: 'The answer is 0 and the scan never places a bucket.' },
  { id: 'req-lone', title: 'Lone hamster', origin: 'requirements', tag: 'Bounds',
    derivationTrace: 'Requirement: the bucket must be on an adjacent cell → no neighbour exists',
    inputExample: 'H', description: 'A single hamster has no neighbour cell at all, so it cannot be fed.',
    testCriteria: 'The answer is -1.' },
  { id: 'req-impossible', title: 'Impossible', origin: 'requirements', tag: 'Hamster',
    derivationTrace: 'Requirement: the neighbour must be empty → both sides are blocked',
    inputExample: '.HHH.', description: 'The middle H has a hamster on each side, so no placement feeds it.',
    testCriteria: 'The answer is -1 once the middle hamster is reached.' },
  { id: 'req-edge', title: 'Hamsters at the edge', origin: 'requirements', tag: 'Position',
    derivationTrace: 'Requirement: a bucket goes on a neighbour → the edge limits the choices',
    inputExample: 'HH..', description: 'The first H can only use cell 1, which is another hamster, so it cannot be fed.',
    testCriteria: 'The answer is -1 at the first hamster.' },
];

export const STRATEGY_CASES = {
  'chosen-greedy': [
    { id: 'greedy-end', title: 'Hamster at the end', origin: 'strategy', strategyId: 'chosen-greedy', tag: 'Position',
      derivationTrace: 'Alternative: One-pass greedy → Position (index n-1)',
      inputExample: '..H', description: 'The right cell is out of bounds, so the scan must use the left cell.',
      testCriteria: 'The bounds check stops the right-side look at the last index.' },
    { id: 'greedy-shared', title: 'Shared bucket', origin: 'strategy', strategyId: 'chosen-greedy', tag: 'Bucket',
      derivationTrace: 'Alternative: One-pass greedy → Bucket (shared neighbour)',
      inputExample: 'H.H', description: 'One bucket serves both hamsters, so the count is 1.',
      testCriteria: 'The answer is 1: the second hamster adds no bucket.' },
    { id: 'greedy-chain', title: 'Chained hamsters', origin: 'strategy', strategyId: 'chosen-greedy', tag: 'Hamster',
      derivationTrace: 'Alternative: One-pass greedy → Hamster (no empty side for the second)',
      inputExample: '.HH', description: 'The first hamster takes the empty left cell; the second has hamsters on both sides.',
      testCriteria: 'The answer is -1 at the second hamster.' },
  ],
  'alt-padded': [
    { id: 'padded-edge', title: 'Padded edge', origin: 'strategy', strategyId: 'alt-padded', tag: 'Position',
      derivationTrace: 'Alternative: Padded string → Position (sentinel at each end)',
      inputExample: '.H', description: 'The padded H makes the edge look like any other hamster.',
      testCriteria: 'The padding does not change the answer.' },
    { id: 'padded-triple', title: 'Three hamsters in a row', origin: 'strategy', strategyId: 'alt-padded', tag: 'Hamster',
      derivationTrace: 'Alternative: Padded string → Hamster (HHH in the padded text)',
      inputExample: '.HHH.', description: 'HHH in the padded string means the middle hamster has no empty neighbour.',
      testCriteria: 'The padded search finds HHH and returns -1.' },
  ],
};

// The cases shown for the chosen approach. Approaches without strategy-specific cases show only the requirements.
export function edgeCasesFor(approachId) {
  return { requirements: REQUIREMENT_CASES, strategy: STRATEGY_CASES[approachId] ?? [] };
}
