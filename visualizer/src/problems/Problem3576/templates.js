// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a parity check: each move flips two neighbours, so count the flips needed for each target sign.

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'parity counts over a sequence' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a fixed budget of changes' },
];

const CODE = `def can_make_equal(nums, k):
    def moves_to(target):
        # cost to make every entry equal to target, with each move flipping a pair of neighbours
        flips = 0
        cur = 1
        for x in nums:
            if x != target * cur:
                flips += 1
                cur = -cur
        return flips
    return any(moves_to(t) <= k for t in (1, -1))
`;

export const template = {
  category: 'Array',
  pattern: 'Parity of flips per target',
  templateName: 'parity-flip-target',
  title: 'Make every entry equal within a move budget',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target set', text: 'Change the allowed final values when more values are possible.' },
    { name: 'Move size', text: 'Change the move count when a move changes a different number of entries.' },
    { name: 'Budget', text: 'Change the budget comparison when the limit is exclusive.' },
  ],
  patterns: [
    { name: 'Two targets', text: 'The final value is one of two choices, so each is tested.' },
    { name: 'Sign flips', text: 'Each flip changes the expected sign, so one pass counts the moves.' },
  ],
};
