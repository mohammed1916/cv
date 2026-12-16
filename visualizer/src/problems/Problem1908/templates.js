// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses the Nim theory: the first player wins when the XOR of the heap sizes is not zero.

const SIMILAR = [
  { number: 292, title: 'Nim Game', relation: 'variation_of', pattern: 'take-away game decided by a simple rule' },
  { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'two-player game with a parity argument' },
];

const CODE = `def first_player_wins(heaps):
    # Nim theory: the position is losing for the player to move when the XOR is zero
    x = 0
    for h in heaps:
        x ^= h
    return x != 0
`;

export const template = {
  category: 'Game theory',
  pattern: 'XOR of pile sizes',
  templateName: 'nim-xor-parity',
  title: 'Decide the winner of a pile-taking game',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move rule', text: 'Change the allowed moves; a different rule needs its own Grundy values.' },
    { name: 'Misere rule', text: 'When the player who takes the last item loses, the test changes for piles of size one.' },
    { name: 'Output', text: 'Return the winning player label rather than a boolean when needed.' },
  ],
  patterns: [
    { name: 'Balanced position', text: 'A zero XOR means every move leaves a non-zero XOR that can be answered.' },
    { name: 'Single pass', text: 'One XOR accumulator decides the result in linear time.' },
  ],
};
