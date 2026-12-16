// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the per-player count: a player wins when they have more than a threshold of wins in one color.

export const template = {
  category: 'Hashing',
  pattern: 'Count events per key and threshold',
  templateName: 'per-key-threshold-count',
  title: 'Find the number of winning players',
  similarProblems: [
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map keyed by value tracks what has been seen' },
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'count occurrences per key then filter by count' },
  ],
  code: `def winning_players(n, picks):
    counts = {}
    for player, color in picks:
        counts.setdefault(player, {})
        counts[player][color] = counts[player].get(color, 0) + 1
    winners = set()
    for player, by_color in counts.items():
        # a player wins when some color count exceeds the player index
        if any(c > player for c in by_color.values()):
            winners.add(player)
    return len(winners)
`,
  commonChanges: [
    { name: 'Threshold', text: 'Change the test from player index to a fixed number; the per-key counts stay.' },
    { name: 'Key shape', text: 'Use a set for winners when only the count matters.' },
  ],
  patterns: [
    { name: 'Nested counts', text: 'Group by two keys, then test the inner count against a rule.' },
  ],
};
