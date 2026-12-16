// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted split choice: adjacent pair sums give the cut costs, and the best cuts are picked from the sorted gaps.

const SIMILAR = [
  { number: 1547, title: 'Minimum Cost to Cut a Stick', relation: 'similar_to', pattern: 'choose cut points by a cost that depends on neighbours' },
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'pair ends after sorting to keep the extremes balanced' },
];

const CODE = `def put_marbles(weights, k):
    n = len(weights)
    if k == 1:
        return 0
    # each cut between i and i+1 adds the pair sum of the two neighbours
    pairs = sorted(weights[i] + weights[i + 1] for i in range(n - 1))
    return sum(pairs[-(k - 1):]) - sum(pairs[:k - 1])
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sorted gap selection',
  templateName: 'sorted-cut-gaps',
  title: 'Put marbles in bags',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of bags', text: 'Change k; the selected cut gaps are the k-1 largest minus the k-1 smallest.' },
    { name: 'Cost per cut', text: 'Change the value of each adjacent gap, and the sort still picks the extremes.' },
  ],
  patterns: [
    { name: 'Adjacent pairs', text: 'Each boundary depends only on its two neighbours, so precompute those sums.' },
    { name: 'Extremes after a sort', text: 'The best and worst cut sets are the largest and smallest sorted values.' },
  ],
};
