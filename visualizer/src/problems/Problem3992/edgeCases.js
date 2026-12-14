// Edge cases for 3992, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Absent', 'Size', 'Repeats', 'Order', 'Front', 'Length']

const REQUIREMENT_CASES = [
  { id: 'req-y-absent', title: 'The letter y does not appear', origin: 'requirements', tag: 'Absent',
    derivationTrace: 'Requirement: every y goes first → with no y, nothing moves to the front',
    inputExample: '{"s":"xxzz","x":"x","y":"q"}', description: 'No letter matches y, so every letter lands in the rest group in its original order.',
    testCriteria: 'The result equals s exactly.' },
  { id: 'req-single-letter', title: 'A single letter', origin: 'requirements', tag: 'Size',
    derivationTrace: 'Requirement: one letter is already a valid arrangement → the loop body runs once',
    inputExample: '{"s":"a","x":"a","y":"b"}', description: 'The only letter is x, so it stays in the rest group and the output is that one letter.',
    testCriteria: 'The result is the same single letter.' },
  { id: 'req-all-y', title: 'Every letter is y', origin: 'requirements', tag: 'Repeats',
    derivationTrace: 'Requirement: repeated y letters are all kept → the front group takes every position',
    inputExample: '{"s":"bbbb","x":"a","y":"b"}', description: 'Every position matches y, so the front group holds all four letters and the rest group is empty.',
    testCriteria: 'The result has the same letters as s in the same order.' },
  { id: 'req-x-and-y-interleaved', title: 'x and y alternate', origin: 'requirements', tag: 'Order',
    derivationTrace: 'Requirement: each y must precede each x → y letters move ahead even when they start later',
    inputExample: '{"s":"xyxyx","x":"x","y":"y"}', description: 'The y letters move to the front, and the x letters keep their relative order behind them.',
    testCriteria: 'Every y in the result appears before every x.' },
]

const STRATEGY_CASES = [
  { id: 'strat-y-already-front', title: 'y already leads', origin: 'strategy', tag: 'Front',
    derivationTrace: 'Strategy: a stable partition keeps the order of each group → a string already in order is unchanged',
    inputExample: '{"s":"kkhh","x":"h","y":"k"}', description: 'The y letters already come first, so moving them forward changes nothing.',
    testCriteria: 'The result equals s.' },
  { id: 'strat-scattered-y', title: 'Scattered y letters', origin: 'strategy', tag: 'Order',
    derivationTrace: 'Strategy: scan once, collect y letters and the rest → the rest keep their original order',
    inputExample: '{"s":"mzqmzq","x":"z","y":"m"}', description: 'The two m letters are pulled to the front, while z and q keep the order they had in the input.',
    testCriteria: 'The rest letters appear in the same relative order as in s.' },
  { id: 'strat-swap-would-break-order', title: 'Other letters stay ordered', origin: 'strategy', tag: 'Order',
    derivationTrace: 'Strategy: a swap-based partition reorders the rest → a stable pass is needed to keep their order',
    inputExample: '{"s":"baba","x":"a","y":"b"}', description: 'Both b letters move forward, and the two a letters keep their order behind them.',
    testCriteria: 'The output keeps the a letters in their original relative order.' },
  { id: 'strat-maximum-length', title: 'Sixteen letters', origin: 'strategy', tag: 'Length',
    derivationTrace: 'Strategy: one pass touches each letter once → the longest allowed input still takes linear work',
    inputExample: '{"s":"qwertyuiopasdfgh","x":"a","y":"s"}', description: 'The single s moves to the front and the other fifteen letters follow in their original order.',
    testCriteria: 'The result has sixteen letters, with the s at the front.' },
]

export const edgeCases = {
  requirements: REQUIREMENT_CASES,
  strategy: STRATEGY_CASES,
  tags: TAGS,
}
