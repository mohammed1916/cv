// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over positions and a small state: count sequences that reach the target through each state.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count paths over small states',
  templateName: 'state-count-dp',
  title: 'Count the number of winning sequences',
  similarProblems: [
    { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each state adds up the previous states' },
    { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'a DP over totals' },
  ],
  code: `def count_sequences(length, moves, target):
    MOD = 10**9 + 7
    # ways[s] = number of sequences of the current length ending in state s
    ways = [1] + [0] * (target)
    for _ in range(length):
        new = [0] * (target + 1)
        for s in range(target + 1):
            for m in moves:
                if s + m <= target:
                    new[s + m] = (new[s + m] + ways[s]) % MOD
        ways = new
    return ways[target]
`,
  commonChanges: [
    { name: 'Move set', text: 'Change the allowed moves; the state table stays the same.' },
  ],
  patterns: [
    { name: 'State table', text: 'Each step extends every state by every allowed move.' },
  ],
};
