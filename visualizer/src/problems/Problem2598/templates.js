// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count each number by its remainder, then build 0, 1, 2 and so on, spending one count from the matching remainder each time.

const CODE = `count = Counter(x % value for x in nums)
mex = 0
while True:
    r = mex % value
    if count[r] == 0: return mex
    count[r] -= 1
    mex += 1
`;

const SIMILAR = [
  { number: 1497, title: 'Check If Array Pairs Are Divisible by k', relation: 'similar_to', pattern: 'count values by remainder' },
  { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'smallest value that cannot be formed' },
];

export const template = {
  category: 'Math',
  pattern: 'Counts by remainder, then greedy build',
  templateName: 'remainder-count-build',
  title: 'Smallest Missing Non-negative Integer After Operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'The step size is the modulus value.' },
    { name: 'Count per remainder', text: 'Each remainder can cover one value per copy.' },
    { name: 'Stop point', text: 'The first gap is the answer.' },
  ],
  patterns: [
    { name: 'Remainder buckets', text: 'Values with the same remainder compete for one slot class.' },
    { name: 'Greedy fill', text: 'Build 0, 1, 2 in order and spend one copy each time.' },
    { name: 'Gap detection', text: 'The first empty bucket ends the build.' },
  ],
};
