// Edge cases for 3983, split by origin. Expected answers are computed by the solver (buildTrace), not typed in.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Length', 'Order', 'Gap', 'Single']

export const requirements = [
  { id: 'req-one-mismatch', title: 'One mismatch can be fixed', origin: 'requirements', tag: 'Gap',
    derivationTrace: 'Requirement: one letter of s may change → a single wrong letter is fixable when t has a free letter in its gap',
    inputExample: '{"s":"abd","t":"abc"}',
    description: 'Only the last letter of s is out of place. Changing it to a letter of t that sits after the matched prefix makes the whole pattern fit.',
    testCriteria: 'The result is true, and the replaced position is the last one.' },
  { id: 'req-too-long', title: 'A longer s never fits', origin: 'requirements', tag: 'Length',
    derivationTrace: 'Requirement: a replacement keeps the length → if s is longer than t the answer is false',
    inputExample: '{"s":"abc","t":"ab"}',
    description: 'Changing a letter cannot shorten s, so three letters cannot be placed in order inside two.',
    testCriteria: 'The result is false, decided by the length check before any scan starts.' },
  { id: 'req-order', title: 'Order still matters', origin: 'requirements', tag: 'Order',
    derivationTrace: 'Requirement: letters must appear in order in t → a reversed pair cannot be repaired by one change',
    inputExample: '{"s":"ab","t":"ba"}',
    description: 'Changing either letter leaves a pattern whose order is reversed relative to ba, so no single replacement makes it fit.',
    testCriteria: 'The result is false.' },
  { id: 'req-first-position', title: 'The first letter can be the one changed', origin: 'requirements', tag: 'Gap',
    derivationTrace: 'Requirement: any position of s may change → the first position is tested as well',
    inputExample: '{"s":"cb","t":"abc"}',
    description: 'Replacing the first letter with a letter of t before the b gives a pattern that fits inside abc.',
    testCriteria: 'The result is true, and the replaced position is the first one.' },
]

export const strategy = [
  { id: 'strat-already-fits', title: 'Already a subsequence still passes', origin: 'strategy', tag: 'Gap',
    derivationTrace: 'Strategy: a free slot exists even with no change → the first position still has room',
    inputExample: '{"s":"ace","t":"abcde"}',
    description: 'Here s already fits inside t. The check still passes, because the slot before the first letter has room for a replacement.',
    testCriteria: 'The result is true at the first position.' },
  { id: 'strat-prefix-runs-out', title: 'The greedy prefix runs out of t', origin: 'strategy', tag: 'Order',
    derivationTrace: 'Strategy: the greedy prefix reaches the end of t → no later position can fit',
    inputExample: '{"s":"abc","t":"cba"}',
    description: 'Matching from the left uses up t before the last letter of s is placed. The scan stops and the answer is false.',
    testCriteria: 'The result is false, and the loop stops early when the prefix reaches the end of t.' },
  { id: 'strat-middle-gap', title: 'The gap is in the middle', origin: 'strategy', tag: 'Gap',
    derivationTrace: 'Strategy: the prefix end and the suffix start leave exactly one free letter → that middle position is replaced',
    inputExample: '{"s":"axc","t":"abc"}',
    description: 'The letter x never appears in t, so it must be the one replaced. Only the b lies between the matched a and the matched c.',
    testCriteria: 'The result is true at index 1, the middle position.' },
  { id: 'strat-single-letter', title: 'A single letter', origin: 'strategy', tag: 'Single',
    derivationTrace: 'Strategy: a one-letter s has the whole of t as its gap → any non-empty t works',
    inputExample: '{"s":"a","t":"b"}',
    description: 'With one letter, the slot before position zero spans all of t, so the letter can be swapped for the letter of t.',
    testCriteria: 'The result is true at index 0.' },
]
