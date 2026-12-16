// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set of reachable states: each value moves into A, B or C and the states are merged.

const SIMILAR = [
  { number: 2935, title: 'Maximum Strong Pair XOR II', relation: 'similar_to', pattern: 'XOR states over a set of values' },
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'XOR of values, with a best combined result' },
];

const CODE = `def max_xor_and(nums):
    # state: (xor of A, and of B or -1 if empty, xor of C)
    states = {(0, -1, 0)}
    for v in nums:
        nxt = set()
        for xa, ab, xc in states:
            nxt.add((xa ^ v, ab, xc))                        # v goes to A
            nxt.add((xa, v if ab == -1 else ab & v, xc))     # v goes to B
            nxt.add((xa, ab, xc ^ v))                        # v goes to C
        states = nxt
    best = 0
    for xa, ab, xc in states:
        best = max(best, xa + (0 if ab == -1 else ab) + xc)
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Set of reachable XOR and AND states',
  templateName: 'partition-state-set',
  title: 'Partition array for maximum XOR and AND',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of groups', text: 'Add one state field for each extra group.' },
    { name: 'Combine rule', text: 'Change the final score when the combine is a sum, OR, or another bit operation.' },
  ],
  patterns: [
    { name: 'Merge equal states', text: 'Two paths with the same state can be merged, which keeps the set small.' },
    { name: 'Place each value', text: 'Every value is placed in one group, so each step branches three ways.' },
  ],
};
