// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a run scan: keep the length of the current increasing run and record the best one.

const SIMILAR = [
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'extend a run while the order keeps increasing' },
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'track the longest increasing run seen so far' },
];

const CODE = `def consecutive_increasing(transactions):
    best = 0
    run = 0
    previous = None
    for amount in transactions:
        if previous is not None and amount > previous:
            run += 1
        else:
            run = 1
        best = max(best, run)
        previous = amount
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Run length scan',
  templateName: 'increasing-run-scan',
  title: 'Consecutive transactions with increasing amounts',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Change the comparison to non-decreasing or decreasing runs.' },
    { name: 'Return value', text: 'Return the run itself instead of its length when needed.' },
  ],
  patterns: [
    { name: 'Reset on break', text: 'A break in the order starts a new run.' },
    { name: 'Track the best', text: 'Record the longest run as the scan goes.' },
  ],
};
