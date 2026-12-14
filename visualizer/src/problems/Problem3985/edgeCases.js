// Edge cases for 3985, split by origin. Expected answers are computed by the solver, not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Single', 'Odd centre', 'Even centre', 'Limit', 'Sum', 'Mismatch']

export const requirements = [
  { id: 'req-single', title: 'A lone value is a palindrome', origin: 'requirements', tag: 'Single',
    derivationTrace: 'Requirement: every value is a subarray of length 1 → that value is a candidate sum',
    inputExample: '{"nums":[9]}', description: 'With one number there is only one subarray, and it reads the same both ways, so its own value is the answer.',
    testCriteria: 'The answer equals the single value.' },
  { id: 'req-odd-centre', title: 'Odd-length palindrome around one value', origin: 'requirements', tag: 'Odd centre',
    derivationTrace: 'Requirement: an odd-length palindrome has one middle value → start the expansion on that value',
    inputExample: '{"nums":[3,8,3]}', description: 'The middle 8 is the centre. Widening once matches the two 3s, so the whole array is a palindrome that beats each single value.',
    testCriteria: 'The best span is the whole array.' },
  { id: 'req-even-centre', title: 'Even-length palindrome between two equal values', origin: 'requirements', tag: 'Even centre',
    derivationTrace: 'Requirement: an even-length palindrome has no middle value → start the expansion between two positions',
    inputExample: '{"nums":[6,2,2,6]}', description: 'The centre sits between the two 2s. Widening then matches the two 6s, so the whole array is the best span.',
    testCriteria: 'The best span is the whole array and it is reached from an even centre.' },
  { id: 'req-large-sum', title: 'Sums above 32-bit range', origin: 'requirements', tag: 'Limit',
    derivationTrace: 'Requirement: values up to 1000000000 and up to 12 numbers → sums can pass 2^31 - 1',
    inputExample: '{"nums":[1000000000,1000000000,1000000000]}', description: 'Every span here is a palindrome, and the full span adds three values of the largest allowed size, so the sum is far above 32-bit range.',
    testCriteria: 'The answer is the full sum, computed without overflow.' },
]

export const strategy = [
  { id: 'strat-sum-not-length', title: 'Longest is not always largest', origin: 'strategy', tag: 'Sum',
    derivationTrace: 'Strategy: compare sums, not span lengths → a single large value can beat a longer palindrome',
    inputExample: '{"nums":[5,1,5,20]}', description: 'The palindrome 5, 1, 5 is longer, but its sum is 11. The single 20 is a shorter palindrome with a bigger sum.',
    testCriteria: 'The best span is the single largest value, not the widest palindrome.' },
  { id: 'strat-stop-at-mismatch', title: 'Widen until the first mismatch', origin: 'strategy', tag: 'Mismatch',
    derivationTrace: 'Strategy: a centre expands only while its ends match → the first mismatch ends that centre',
    inputExample: '{"nums":[2,9,4,9,2,7]}', description: 'Around the 4 the expansion reaches 9, 9 and then 2, 2. The next ends are 2 and 7, which differ, so this centre stops there.',
    testCriteria: 'The best span is the five-value palindrome, and the expansion stops at the 7.' },
  { id: 'strat-whole-array', title: 'Whole array is the best span', origin: 'strategy', tag: 'Odd centre',
    derivationTrace: 'Strategy: the widest palindrome at the middle centre is the whole array → compare it with the inner spans',
    inputExample: '{"nums":[6,1,6,1,6]}', description: 'Inner spans such as 1, 6, 1 and 6, 1, 6 are palindromes, but the whole array adds the most value on top of them.',
    testCriteria: 'The best span is the whole array.' },
  { id: 'strat-equal-ends-only', title: 'Equal ends are not enough', origin: 'strategy', tag: 'Mismatch',
    derivationTrace: 'Strategy: the whole span needs every inner pair to match → equal outer ends alone do not make a palindrome',
    inputExample: '{"nums":[5,2,7,5]}', description: 'The outer 5s match, but the inside 2 and 7 do not, so the whole array is not a palindrome. The best answer is the largest single value.',
    testCriteria: 'The best span is the single 7.' },
]
