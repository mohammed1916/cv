// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a game-state check: a player who faces a position with no winning move loses, so reason backward from the small cases.

export const template = {
  category: 'Game Theory',
  pattern: 'Win and lose states',
  templateName: 'win-lose-states',
  title: 'Stone removal game',
  similarProblems: [
    { number: 292, title: 'Nim Game', relation: 'similar_to', pattern: 'a winning position depends on a small remainder' },
    { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'win or lose from each state' },
  ],
  code: `def can_win(stones):
    # a position is winning when some move leaves the opponent in a losing position
    win = [False] * (stones + 1)
    for s in range(1, stones + 1):
        for take in range(1, min(s, 3) + 1):
            if not win[s - take]:
                win[s] = True
                break
    return win[stones]
`,
  commonChanges: [
    { name: 'Move set', text: 'Change the allowed moves; the win-lose table stays the same.' },
  ],
  patterns: [
    { name: 'Backward states', text: 'Compute each state from smaller ones, so every answer is known in order.' },
  ],
};
