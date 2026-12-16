// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the left-to-right DP over an index with a carried state: decide each pair before moving on.

const SIMILAR = [
  { number: 1513, title: 'Number of Substrings With Only 1s', relation: 'similar_to', pattern: 'scan a binary string with a running state' },
  { number: 2116, title: 'Check if a Parentheses String Can Be Valid', relation: 'similar_to', pattern: 'left to right decisions with a flexible choice' },
];

const CODE = `def min_operations_to_transform(s1, s2):
    n = len(s1)
    # dp[carry] = fewest operations so far, where carry says a pair is open into this index
    dp = {0: 0}
    for i in range(n):
        nxt = {}
        for carry, cost in dp.items():
            for op in (0, 1):
                new_carry = op
                step = cost + (1 if s1[i] != s2[i] else 0) + op
                nxt[new_carry] = min(nxt.get(new_carry, float("inf")), step)
        dp = nxt
    return dp.get(0, -1)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Left to right with a carried state',
  templateName: 'carry-state-dp',
  title: 'Minimum operations to transform a binary string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the cost and the carry effect of each operation.' },
    { name: 'Carry meaning', text: 'Redefine the carried state to match the pairing rule.' },
    { name: 'Final state', text: 'Accept only the final carry values the task allows.' },
  ],
  patterns: [
    { name: 'Carry state', text: 'A small state records what is pending from the left.' },
    { name: 'Table per index', text: 'Each index replaces the state table.' },
    { name: 'Min cost', text: 'Keep the cheapest route into each state.' },
  ],
};
