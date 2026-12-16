// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tracks the surviving value through alternating halving passes, so each pass is a formula.

const SIMILAR = [
  { number: 390, title: 'Elimination Game', relation: 'similar_to', pattern: 'alternating elimination from each end, tracked with a first value and a step' },
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'survivor index from a recurrence over shrinking size' },
];

const CODE = `def last_remaining(n):
    first = 1
    step = 1
    remaining = n
    from_left = True
    while remaining > 1:
        if from_left or remaining % 2 == 1:
            first += step            # the first value moves when it is removed
        step *= 2
        remaining //= 2
        from_left = not from_left
    return first
`;

export const template = {
  category: 'Math',
  pattern: 'Survivor by halving',
  templateName: 'survivor-halving',
  title: 'Last remaining integer after alternating deletion operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Start side', text: 'Change the first deletion side and the parity test to match the statement.' },
    { name: 'Stop rule', text: 'Stop when one value is left, as in the loop test.' },
  ],
  patterns: [
    { name: 'Track the first', text: 'Only the first surviving value and the gap between survivors are needed.' },
    { name: 'Halve each round', text: 'Each pass halves the count, so the loop runs logarithmically many times.' },
  ],
};
