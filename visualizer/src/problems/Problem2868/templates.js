// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a game-state rule: the winner depends on a fixed comparison of the two players' scores.

const SIMILAR = [
  { number: 292, title: 'Nim Game', relation: 'similar_to', pattern: 'a winner decided by a simple rule on the state' },
  { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'turn-based totals decide the winner' },
];

const CODE = `def alice_wins(alice, bob):
    # alice and bob are lists of moves with their values
    return sum(alice) > sum(bob)
`;

export const template = {
  category: 'Game Theory',
  pattern: 'Compare totals by rule',
  templateName: 'turn-total-compare',
  title: 'The wording game',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change how each move is scored before totals are compared.' },
    { name: 'Ties', text: 'Define what a tie means for the answer.' },
  ],
  patterns: [
    { name: 'Totals decide', text: 'When the rule is a sum, compare the sums.' },
    { name: 'Check the rule', text: 'Read the rule for ties and special moves before coding.' },
  ],
};
