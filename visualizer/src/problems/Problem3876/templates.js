// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries both target parities and takes the cheaper one, using prefix counts for each.

const SIMILAR = [
  { number: 3875, title: 'Construct Uniform Parity Array I', relation: 'variation_of', pattern: 'the same parity split, with a choice of target for each position' },
];

const CODE = `def construct_uniform_parity_two(nums):
    best = float("inf")
    for target in (0, 1):             # try making every value even, then odd
        cost = 0
        for x in nums:
            if x % 2 != target:
                cost += 1
        best = min(best, cost)
    return best
`;

export const template = {
  category: 'Parity',
  pattern: 'Try both parity targets',
  templateName: 'parity-two-targets',
  title: 'Construct uniform parity array II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Targets', text: 'Change the set of targets to the one in the statement.' },
    { name: 'Cost', text: 'Use prefix counts when the cost depends on positions.' },
  ],
  patterns: [
    { name: 'Two targets', text: 'The answer is the cheaper of the two uniform targets.' },
    { name: 'Mismatch count', text: 'Each value with the wrong parity costs one change.' },
  ],
};
