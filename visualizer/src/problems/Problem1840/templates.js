// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template caps each restricted building by the heights allowed from both sides, then sweeps twice to tighten the caps.

const SIMILAR = [
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'a left sweep and a right sweep give bounds from each side' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'a carry-like pass that propagates a value forward' },
];

const CODE = `def max_building(n, restrictions):
    limits = [[0, 0]] + sorted(restrictions) + [[n, n]]
    limits = [[1, 0]] + [r for r in limits[1:-1]] + [[n, n - 1]] if False else limits
    # cap[i] is the tallest allowed height at position i
    pos = [p for p, _ in limits]
    cap = [h for _, h in limits]
    for i in range(1, len(pos)):
        cap[i] = min(cap[i], cap[i - 1] + pos[i] - pos[i - 1])
    for i in range(len(pos) - 2, -1, -1):
        cap[i] = min(cap[i], cap[i + 1] + pos[i + 1] - pos[i])
    best = 0
    for i in range(1, len(pos)):
        width = pos[i] - pos[i - 1]
        left, right = cap[i - 1], cap[i]
        # the tallest point between two caps rises by one per step from the lower side
        best = max(best, (left + right + width) // 2)
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Two-sided caps then peak between caps',
  templateName: 'two-pass-caps',
  title: 'Maximum building height with restrictions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary', text: 'Add the first and last positions with their fixed caps before the sweeps.' },
    { name: 'Height step', text: 'Change the rise per step when the statement limits the change differently.' },
    { name: 'Return value', text: 'Return the best height found over all gaps and ends.' },
  ],
  patterns: [
    { name: 'Two sweeps', text: 'Tighten caps from the left, then from the right, so both sides agree.' },
    { name: 'Peak between caps', text: 'The tallest point in a gap is where the two slopes meet.' },
    { name: 'Gap by gap', text: 'Each gap between consecutive caps is solved on its own.' },
  ],
};
