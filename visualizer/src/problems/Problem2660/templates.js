// No meaningful similar problems: the two general patterns below stand in for them.
// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: score with a lookback. The code is the folder's own Python reference.

const CODE = "def bowling_winner(player1, player2):\n    score1 = 0\n    score2 = 0\n    for i in range(len(player1)):\n        d1 = (i >= 1 and player1[i - 1] == 10) or (i >= 2 and player1[i - 2] == 10)\n        d2 = (i >= 1 and player2[i - 1] == 10) or (i >= 2 and player2[i - 2] == 10)\n        score1 += 2 * player1[i] if d1 else player1[i]\n        score2 += 2 * player2[i] if d2 else player2[i]\n    if score1 > score2:\n        return 1\n    if score2 > score1:\n        return 2\n    return 0\n";

const SIMILAR = [
  { number: 682, title: 'Baseball Game', relation: 'similar_to', pattern: 'score a turn using the earlier turns' },
];

export const template = {
  category: "Simulation",
  pattern: "Score with a lookback",
  templateName: "score-lookback",
  title: "Determine the Winner of a Bowling Game",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ten pins", text: "Each throw adds its pins, plus a bonus for strikes and spares." },
    { name: "Bonus", text: "The bonus depends on the next one or two throws." },
    { name: "Winner", text: "The player with the larger total wins." },
  ],
  patterns: [
    { name: "Walk the throws", text: "Track the previous two throws for bonuses." },
    { name: "Compare totals", text: "The final totals decide the result." },
  ],
};
