// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the automaton-state DP: track the cheapest cost for each matcher state as the string is read.

const SIMILAR = [
  { number: 1653, title: 'Minimum Deletions to Make String Balanced', relation: 'similar_to', pattern: 'cheapest cost per state while scanning' },
  { number: 926, title: 'Flip String to Monotone Increasing', relation: 'similar_to', pattern: 'two states with flip costs' },
];

const CODE = `def min_flips_coherent(s, pattern):
    # best[state] = fewest flips so far that leave the matcher in this state
    INF = float("inf")
    best = {0: 0}
    for ch in s:
        nxt = {}
        for state, cost in best.items():
            for bit in ("0", "1"):
                flip = 0 if bit == ch else 1
                new_state = advance(state, bit, pattern)
                nxt[new_state] = min(nxt.get(new_state, INF), cost + flip)
        best = nxt
    return min(best.values())
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Cheapest cost per automaton state',
  templateName: 'state-cost-scan',
  title: 'Minimum flips with a matcher state',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'State set', text: 'Define the state as the matched prefix length or the last two bits.' },
    { name: 'Flip cost', text: 'Charge one for every character that differs from the chosen bit.' },
    { name: 'Final answer', text: 'Pick the best cost among accepting states only.' },
  ],
  patterns: [
    { name: 'One table per character', text: 'Each character replaces the table with the next layer of states.' },
    { name: 'Min per target state', text: 'Several paths can reach one state, so keep only the cheapest.' },
    { name: 'Transition function', text: 'Keep the matcher logic in one function so the DP reads clearly.' },
  ],
};
