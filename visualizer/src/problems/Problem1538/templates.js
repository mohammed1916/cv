// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template pairs up positions and lets each disagreeing pair cancel, so the majority value survives.

const SIMILAR = [
  { number: 374, title: 'Guess Number Higher or Lower', relation: 'similar_to', pattern: 'an oracle answers each query' },
];

const CODE = `def guess_majority(same, n):
    # same(i, j) is the oracle: True when positions i and j hold equal values
    survivors = list(range(n))
    while len(survivors) > 1:
        a = survivors.pop()
        b = survivors.pop()
        if not same(a, b):
            continue            # a disagreeing pair is discarded in full
        survivors.append(a)     # an agreeing pair keeps one representative
    return survivors[0]
`;

export const template = {
  category: 'Interactive',
  pattern: 'Pair cancellation with an oracle',
  templateName: 'oracle-pair-cancel',
  title: 'Find the majority element of a hidden array with queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query budget', text: 'Count the oracle calls and stop when the budget reaches its limit.' },
    { name: 'Answer type', text: 'Change the decision rule when the oracle returns a ranking instead of a yes or no.' },
    { name: 'Final check', text: 'Confirm the candidate with one more pass of queries when the statement requires proof.' },
  ],
  patterns: [
    { name: 'Pair then cancel', text: 'A disagreeing pair cannot both be the majority, so both can be dropped.' },
    { name: 'Majority wins', text: 'A value that appears more than half the time survives every cancellation.' },
    { name: 'Limit queries', text: 'The solution must never ask more than the allowed number of queries.' },
  ],
};
