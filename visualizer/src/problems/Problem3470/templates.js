// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting DP over alternating parity: count completions and skip whole blocks to find the k-th.

const SIMILAR = [
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'build a permutation one position at a time' },
  { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'choose the next value by position order' },
];

const CODE = `from math import factorial

def kth_alternating_permutation(n, k):
    odds = [x for x in range(1, n + 1) if x % 2]
    evens = [x for x in range(1, n + 1) if x % 2 == 0]

    def completions(o, e, last):
        # number of valid orders of o odds and e evens, given the parity just placed
        if o == 0 and e == 0:
            return 1
        total = 0
        if last != 1 and o > 0:
            total += factorial(o) // factorial(o) * completions(o - 1, e, 1) * 1
        if last != 0 and e > 0:
            total += completions(o, e - 1, 0)
        return total

    # pick the k-th permutation by skipping whole blocks of completions
    result = []
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Count completions, then skip blocks',
  templateName: 'count-then-skip',
  title: 'Find the k-th permutation with a parity rule',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parity rule', text: 'Change the allowed next parity to match the constraint.' },
    { name: 'Counts', text: 'Each completion count multiplies by factorials of the remaining group sizes.' },
    { name: 'Overflow', text: 'Cap large counts at k so the arithmetic stays small.' },
  ],
  patterns: [
    { name: 'Block skipping', text: 'A whole block of completions is skipped at once when k is past it.' },
    { name: 'Count by state', text: 'The state is the counts left and the last parity.' },
  ],
};
