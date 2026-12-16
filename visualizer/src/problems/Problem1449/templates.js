// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the exact-cost table: for each total, keep the most digits that sum to exactly that cost.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'variation_of', pattern: 'exact-sum table over amounts, filled from smaller amounts' },
  { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: 'two-budget table where each item is taken or skipped' },
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'exact-sum table that counts ways instead of optimising length' },
];

const CODE = `def largest_with_cost(cost, target):
    NONE = -1
    length = [NONE] * (target + 1)   # most digits that sum to exactly t
    length[0] = 0
    for t in range(1, target + 1):
        for d in range(1, 10):
            c = cost[d - 1]
            if c <= t and length[t - c] != NONE:
                length[t] = max(length[t], length[t - c] + 1)
    if length[target] == NONE:
        return "0"
    rem = target
    digits = ""
    while rem > 0:                    # rebuild the answer greedily from the table
        for d in range(9, 0, -1):
            c = cost[d - 1]
            if c <= rem and length[rem - c] == length[rem] - 1:
                digits += str(d)
                rem -= c
                break
    return digits
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Exact-sum table with reconstruction',
  templateName: 'exact-cost-table',
  title: 'Largest number from digit costs with an exact total',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Objective', text: 'Maximise a count, minimise a count, or count ways; each changes the combine step in the table.' },
    { name: 'Exact or at most', text: 'Use a filled sentinel for exact totals, or take the best over all totals up to the limit.' },
    { name: 'Ordering of output', text: 'Greedy reconstruction from the largest digit works only when the table already holds the best length.' },
  ],
  patterns: [
    { name: 'Sentinel for unreachable', text: 'Mark totals that cannot be reached so they never feed a later count.' },
    { name: 'Rebuild from the table', text: 'Walk back from the target, choosing the largest digit that keeps the table value one lower.' },
    { name: 'Cost is the step size', text: 'Each item moves the total by its own cost, so the table has one step per item.' },
  ],
};
