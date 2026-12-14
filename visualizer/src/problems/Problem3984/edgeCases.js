// Edge cases for 3984, split by origin. Expected answers come from the solver (the trace run), not from this file.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Negative', 'Ties', 'Repeats', 'Limits', 'Mixed']

export const requirements = [
  { id: 'req-smallest-value', title: 'A single value of one', origin: 'requirements', tag: 'Negative',
    derivationTrace: 'Requirement: the answer is kept non-negative after the modulus → a negative product is shifted into range',
    inputExample: '[1]', description: 'The only divisor tried that can matter is k = 2, and 1 is not a multiple of it, so the best score is negative. The final step still returns a value from 0 to 1000000006.',
    testCriteria: 'The answer is non-negative and equals the solver result after the modulus.' },
  { id: 'req-tie-smallest-k', title: 'Several divisors reach the same score', origin: 'requirements', tag: 'Ties',
    derivationTrace: 'Requirement: when two divisors tie, the smaller one is the answer → the strict comparison keeps the first k',
    inputExample: '[6]', description: '2, 3 and 6 each divide the single value, so each gives the same score. The smallest of them is kept.',
    testCriteria: 'The kept divisor is the smallest k that reaches the best score.' },
  { id: 'req-repeated-values', title: 'Repeated values are separate positions', origin: 'requirements', tag: 'Repeats',
    derivationTrace: 'Requirement: every position counts on its own → equal values add up inside one interval',
    inputExample: '[3,3,3,3]', description: 'Every 3 is a multiple of 3, so the whole array is one interval that earns all four values.',
    testCriteria: 'The best interval covers all four positions and the divisor is 3.' },
  { id: 'req-length-limit', title: 'Longest input with the largest values', origin: 'requirements', tag: 'Limits',
    derivationTrace: 'Requirement: up to 30 values, each up to 30 → the candidate loop and the score must still fit the visualization',
    inputExample: JSON.stringify(Array(30).fill(30)), description: 'Thirty copies of 30 are all divisible by many candidate divisors, so the score grows with the length of the array.',
    testCriteria: 'The run finishes, the score uses the whole array, and the answer is taken modulo 1000000007.' },
]

export const strategy = [
  { id: 'strat-trim-interval', title: 'A middle multiple is kept alone', origin: 'strategy', tag: 'Mixed',
    derivationTrace: 'Strategy: best interval per divisor → for one k, neighbours that cost more than they earn are left out',
    inputExample: '[2,9,4]', description: 'With k = 3 only the 9 is a multiple. The 2 and the 4 would cost more than they add, so the best interval is the 9 by itself.',
    testCriteria: 'For the winning k the best interval is the single multiple, not an interval that includes its neighbours.' },
  { id: 'strat-whole-array', title: 'One divisor covers every value', origin: 'strategy', tag: 'Mixed',
    derivationTrace: 'Strategy: scan every divisor → a divisor that divides all values makes the whole array the best interval',
    inputExample: '[2,4,6,8]', description: 'Every value is even, so k = 2 earns for all four positions. The interval that covers the whole array wins.',
    testCriteria: 'The kept divisor is 2 and the best interval is the whole array.' },
  { id: 'strat-tie-two-divisors', title: 'Two divisors tie on the same interval', origin: 'strategy', tag: 'Ties',
    derivationTrace: 'Strategy: strict comparison across divisors → a later k that only ties the best score does not replace it',
    inputExample: '[5,7,10]', description: 'The 10 is a multiple of 2, 5 and 10, so each of those divisors reaches the same best score. The 7 costs for every divisor here. The smallest winning divisor is kept.',
    testCriteria: 'The kept divisor is the smallest k that reaches the best score.' },
  { id: 'strat-negative-then-larger', title: 'Early divisors score negative', origin: 'strategy', tag: 'Negative',
    derivationTrace: 'Strategy: start from the first divisor → a later divisor with a positive score replaces a negative best',
    inputExample: '[7,11]', description: 'For small divisors both values cost, so the best score is negative. Divisors 7 and 11 each earn one of the values, and the larger positive score replaces the earlier one.',
    testCriteria: 'The best score is not negative after the divisor that divides a value is reached, and the kept divisor is 11.' },
]
