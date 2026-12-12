// Edge cases for 3732, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Bounds', 'Sign', 'Zero', 'Duplicates']

const REQUIREMENT_CASES = [
  { id: 'req-bound', title: 'A bound can be the best choice', origin: 'requirements', tag: 'Bounds',
    derivationTrace: 'Requirement: one value may change → test both bounds at that position',
    inputExample: '[-4,6,0]', description: 'Replacing the 0 with -100000 makes -4 and -100000 a positive pair, and the 6 completes the triple.',
    testCriteria: 'The best triple uses the replaced value at -100000.' },
  { id: 'req-dup-values', title: 'Equal values are separate positions', origin: 'requirements', tag: 'Duplicates',
    derivationTrace: 'Requirement: each position holds its own value → repeated values are still distinct entries',
    inputExample: '[-10,-10,-10]', description: 'Replacing one -10 with 100000 gives -10 × -10 × 100000. The two -10 values are different positions, so both can be used.',
    testCriteria: 'The answer is 10000000 and the triple uses two different positions.' },
  { id: 'req-dup-zeros', title: 'Duplicate zeros', origin: 'requirements', tag: 'Zero',
    derivationTrace: 'Requirement: a triple with a 0 has product 0 → zeros only tie the answer',
    inputExample: '[0,0,5]', description: 'Every triple here contains a zero unless a bound replaces one of them, and then it still contains the other zero. The best possible product is 0.',
    testCriteria: 'The answer is 0 with no special zero rule.' },
  { id: 'req-all-zeros', title: 'All zeros', origin: 'requirements', tag: 'Zero',
    derivationTrace: 'Requirement: a product with a 0 is 0 → all-zero input stays at 0',
    inputExample: '[0,0,0]', description: 'The triple always contains a zero, even after one value becomes a bound. The answer is 0.',
    testCriteria: 'The answer is 0.' },
]

const STRATEGY_CASES = [
  { id: 'strat-all-positive', title: 'All positive', origin: 'strategy', tag: 'Sign',
    derivationTrace: 'Strategy: sorted extremes → the three largest when every product is positive',
    inputExample: '[2,5,7,1]', description: 'Replacing the 1 with 100000 leaves three large positives. Their product 100000 × 7 × 5 is the best.',
    testCriteria: 'The best triple is the three largest values.' },
  { id: 'strat-two-negatives', title: 'Two negatives and a positive', origin: 'strategy', tag: 'Sign',
    derivationTrace: 'Strategy: the two smallest values pair up → their product is positive',
    inputExample: '[-10,-8,2]', description: 'Replacing the 2 with 100000 lets the two negatives cancel: -10 × -8 × 100000.',
    testCriteria: 'The best triple uses the two smallest values and the largest.' },
  { id: 'strat-negative-positive', title: 'Negative times positive', origin: 'strategy', tag: 'Sign',
    derivationTrace: 'Strategy: one negative with positives → the sign needs a second negative',
    inputExample: '[-10,5,7]', description: 'A positive triple is not reachable without help. Replacing the 5 with -100000 gives -10 × -100000 × 7, which is the best.',
    testCriteria: 'The best triple contains the replaced bound.' },
  { id: 'strat-zero-negatives', title: 'Zero and two negatives', origin: 'strategy', tag: 'Zero',
    derivationTrace: 'Strategy: a zero loses to a positive pair of negatives → the zero is replaced',
    inputExample: '[-5,-3,0]', description: 'The zero is replaced with 100000, so -5 × -3 × 100000 beats any triple that keeps the zero.',
    testCriteria: 'The best triple does not keep the zero.' },
]

export const edgeCases = {
  requirements: REQUIREMENT_CASES,
  strategy: STRATEGY_CASES,
  tags: TAGS,
}
