// Edge cases for 3658, split by origin. Inputs are original; expected answers come from the solver (run.result).
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Bounds', 'Parity', 'Sums', 'Euclid']

const REQUIREMENT_CASES = [
  { id: 'req-smallest-n', title: 'Smallest n', origin: 'requirements', tag: 'Bounds',
    derivationTrace: 'Requirement: 1 ≤ n → the smallest input has one odd and one even term',
    inputExample: '{"n":1}', description: 'The odd sum is the single term 1 and the even sum is the single term 2. The loop runs once.',
    testCriteria: 'The answer equals n, which is 1 here.' },
  { id: 'req-largest-n', title: 'Largest n', origin: 'requirements', tag: 'Bounds',
    derivationTrace: 'Requirement: n ≤ 40 → the sums stay small enough to trace by hand',
    inputExample: '{"n":40}', description: 'The odd sum is 40 × 40 and the even sum is 40 × 41. Both fit comfortably in ordinary integers.',
    testCriteria: 'The answer equals n = 40 and the Euclid run still finishes in a fixed number of steps.' },
  { id: 'req-even-n', title: 'Even n', origin: 'requirements', tag: 'Parity',
    derivationTrace: 'Requirement: any n ≥ 1 is allowed → the parity of n must not change the rule',
    inputExample: '{"n":2}', description: 'With two terms in each list, the odd and even sums still differ by exactly n.',
    testCriteria: 'The answer equals n = 2.' },
  { id: 'req-odd-n', title: 'Odd n', origin: 'requirements', tag: 'Parity',
    derivationTrace: 'Requirement: any n ≥ 1 is allowed → an odd n must give the same shared-factor result',
    inputExample: '{"n":3}', description: 'The sums are 3 × 3 and 3 × 4, which still share the factor 3 even though n is odd.',
    testCriteria: 'The answer equals n = 3.' },
]

const STRATEGY_CASES = [
  { id: 'strat-closed-form', title: 'Closed form replaces the loop', origin: 'strategy', tag: 'Sums',
    derivationTrace: 'Strategy: the odd and even sums are rectangles → n² and n(n + 1) skip the loop',
    inputExample: '{"n":6}', description: 'Adding the terms one by one and using the rectangle formulas reach the same two totals, so the loop can be replaced.',
    testCriteria: 'The loop-built sums match n × n and n × (n + 1).' },
  { id: 'strat-consecutive', title: 'Consecutive factors are coprime', origin: 'strategy', tag: 'Euclid',
    derivationTrace: 'Strategy: n and n + 1 differ by 1 → their gcd is 1, so the shared factor n is the answer',
    inputExample: '{"n":5}', description: 'Any common divisor of n and n + 1 must divide their difference, which is 1. So only the factor n is shared.',
    testCriteria: 'The answer equals n.' },
  { id: 'strat-euclid-short', title: 'Short Euclid run', origin: 'strategy', tag: 'Euclid',
    derivationTrace: 'Strategy: the two totals differ by n → Euclid takes a short, fixed path',
    inputExample: '{"n":20}', description: 'The first Euclid step replaces the pair with the smaller total and the difference. Only a few steps follow before the second number reaches 0.',
    testCriteria: 'The trace ends at the answer n after its last Euclid step.' },
  { id: 'strat-shared-factor', title: 'Pull out the shared factor', origin: 'strategy', tag: 'Sums',
    derivationTrace: 'Strategy: write both totals as n × x and n × y → gcd = n × gcd(x, y)',
    inputExample: '{"n":12}', description: 'Both totals contain n as a factor. Dividing it out leaves n and n + 1, which are coprime.',
    testCriteria: 'The answer is n, and the shared factor is the reason.' },
]

export const edgeCases = {
  requirements: REQUIREMENT_CASES,
  strategy: STRATEGY_CASES,
  tags: TAGS,
}
