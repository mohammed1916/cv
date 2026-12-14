// Edge cases for 3990, split by origin. Expected answers come from the solver (buildTrace), not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Start', 'Doubling', 'Adding', 'Limit', 'Binary']

export const requirements = [
  { id: 'req-one-path', title: 'One path needs only the corridor', origin: 'requirements', tag: 'Start',
    derivationTrace: 'Requirement: k = 1 needs exactly one route → the starting corridor alone is enough',
    inputExample: '{"k":1}', description: 'With k = 1 there is no binary digit after the leading 1, so nothing is doubled or added. The grid is just the first corridor.',
    testCriteria: 'The chain of counts is just the starting count, and the grid has exactly one route.' },
  { id: 'req-power-two', title: 'Powers of two only double', origin: 'requirements', tag: 'Doubling',
    derivationTrace: 'Requirement: k = 2^m needs m doublings and no additions → every later digit is 0',
    inputExample: '{"k":64}', description: 'The binary digits of 64 are a 1 followed by zeros. Each zero only opens another 2 by 2 block, so the count doubles each round.',
    testCriteria: 'The chain of counts only doubles, and it ends at 64.' },
  { id: 'req-add-after-double', title: 'A one digit adds one route', origin: 'requirements', tag: 'Adding',
    derivationTrace: 'Requirement: a 1 digit needs one extra route beyond the doubled count → a corridor from the edge adds 1',
    inputExample: '{"k":3}', description: 'The digits of 3 are 1 and 1. The second digit doubles the count to 2, then a corridor from the edge brings it to 3.',
    testCriteria: 'The chain of counts is doubled first and then increased by one, and it ends at 3.' },
  { id: 'req-limit', title: 'Largest k stays inside the grid', origin: 'requirements', tag: 'Limit',
    derivationTrace: 'Requirement: the grid may be at most 25 by 25 → the largest allowed k must still fit',
    inputExample: '{"k":1000}', description: 'The largest allowed k has the most binary digits, so it uses the most steps. The grid must still stay within the size limit.',
    testCriteria: 'The chain of counts ends at 1000, and the grid is no larger than 25 by 25.' },
]

export const strategy = [
  { id: 'strat-zero-digit', title: 'A zero digit only doubles', origin: 'strategy', tag: 'Doubling',
    derivationTrace: 'Strategy: a 0 digit adds nothing → the count only doubles at that step',
    inputExample: '{"k":10}', description: 'The digits of 10 are 1, 0, 1, 0. The zero digits skip the corridor step, so only the block doubles there.',
    testCriteria: 'The chain of counts skips the addition at each zero digit.' },
  { id: 'strat-side-alternates', title: 'The corridor side alternates', origin: 'strategy', tag: 'Adding',
    derivationTrace: 'Strategy: each 1 digit takes the side with more room → the two sides take turns',
    inputExample: '{"k":5}', description: 'After a doubling the block is square, so the first 1 digit uses the top side. The next 1 digit then uses the left side, which keeps both dimensions balanced.',
    testCriteria: 'The chain of counts ends at 5, and the grid stays within 25 by 25.' },
  { id: 'strat-binary-chain', title: 'Binary digits give a chain', origin: 'strategy', tag: 'Binary',
    derivationTrace: 'Strategy: reading k from the left turns it into a chain of doublings and +1 steps',
    inputExample: '{"k":7}', description: 'The binary digits of 7 are 1, 1, 1. Each digit contributes a doubling, and each 1 adds one, which builds the count in a fixed number of steps.',
    testCriteria: 'The chain of counts ends at 7 and every step is a doubling or a +1.' },
  { id: 'strat-mixed-digits', title: 'Mixed digits in one run', origin: 'strategy', tag: 'Binary',
    derivationTrace: 'Strategy: 0 and 1 digits can be mixed → each digit is read once, in order',
    inputExample: '{"k":11}', description: 'The digits of 11 are 1, 0, 1, 1. Zeros and ones alternate the way the chain works, so the answer depends on reading every digit in order.',
    testCriteria: 'The chain of counts ends at 11 and includes both doubling-only and doubling-plus-one steps.' },
]
