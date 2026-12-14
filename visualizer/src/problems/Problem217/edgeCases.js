// Edge cases for Contains Duplicate, split by origin. Inputs are original and short enough for the visual limit.
// Expected answers come from the solver's trace, so this file states only what each case should show.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Length', 'Range', 'Repeats', 'Sign', 'Early exit']

export const requirements = [
  { id: 'req-single-value', title: 'A single value', origin: 'requirements', tag: 'Length',
    derivationTrace: 'Requirement: the array has at least one number → a one-element array has nothing to pair with',
    inputExample: '[6]', description: 'With one value the set is empty when the value is read, so nothing can match it. The scan reads the value once and finishes.',
    testCriteria: 'The trace reads one value and the answer follows the solver with no repeat found.' },
  { id: 'req-extreme-range', title: 'Extreme values with no repeat', origin: 'requirements', tag: 'Range',
    derivationTrace: 'Requirement: values range from -10^9 to 10^9 → the set must handle the largest and smallest allowed values',
    inputExample: '[1000000000,-1000000000,0]', description: 'The two extreme values and zero are all different, so each is added to the set and no match appears.',
    testCriteria: 'Every value is added to the set and the scan reaches the end.' },
  { id: 'req-far-repeat', title: 'A repeat far from its first copy', origin: 'requirements', tag: 'Repeats',
    derivationTrace: 'Requirement: a duplicate may be anywhere in the array → the scan must keep earlier values until the end',
    inputExample: '[5,1,8,2,5]', description: 'The first 5 is stored at the start, and the second 5 near the end is caught by the set lookup.',
    testCriteria: 'The repeat is found at the position of the second copy, and the first copy is the one it matches.' },
  { id: 'req-all-same', title: 'Every value is the same', origin: 'requirements', tag: 'Repeats',
    derivationTrace: 'Requirement: any count of values is allowed → the first repeat can happen at the second read',
    inputExample: '[3,3,3,3]', description: 'The second value already matches the first, so the scan stops after two reads.',
    testCriteria: 'The trace stops at the second position and does not read the rest.' },
]

export const strategy = [
  { id: 'strat-early-stop', title: 'Stop at the first proof', origin: 'strategy', tag: 'Early exit',
    derivationTrace: 'Strategy: one repeat settles the answer → return as soon as a value is already in the set',
    inputExample: '[4,9,2,9,7,1,3]', description: 'The second 9 is caught before the later values are read, so the scan returns early.',
    testCriteria: 'The trace stops at the first repeated read and no later frame is recorded.' },
  { id: 'strat-negative-pair', title: 'Negative duplicates', origin: 'strategy', tag: 'Sign',
    derivationTrace: 'Strategy: equality is the test → a negative value matches its own negative copy',
    inputExample: '[-7,7,-7]', description: 'The set compares exact values, so -7 matches -7 while 7 is a separate value.',
    testCriteria: 'The repeat is reported for the second -7 only.' },
  { id: 'strat-zero-once', title: 'Zero with no repeat', origin: 'strategy', tag: 'Sign',
    derivationTrace: 'Strategy: zero is an ordinary value in the set → it is only a duplicate when it appears twice',
    inputExample: '[0,-1,1]', description: 'Zero is added to the set like any other value. Since it appears once, no match happens.',
    testCriteria: 'Zero is stored once and the scan finishes with no repeat.' },
  { id: 'strat-zero-repeat', title: 'Repeated zeros far apart', origin: 'strategy', tag: 'Repeats',
    derivationTrace: 'Strategy: the set check ignores position → two zeros with values between them still match',
    inputExample: '[0,5,6,0]', description: 'The second zero is found in the set even though other values sit between the two zeros.',
    testCriteria: 'The repeat is found at the second zero and the middle values are only added.' },
]
