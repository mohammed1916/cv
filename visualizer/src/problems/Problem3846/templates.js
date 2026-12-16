// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sums the distance between each pair of consecutive characters on a keyboard layout.

const SIMILAR = [
  { number: 1138, title: 'Alphabet Board Path', relation: 'similar_to', pattern: 'move between keys on a grid and add the distances' },
];

const CODE = `def total_typing_distance(layout, text):
    pos = {ch: i for i, ch in enumerate(layout)}
    cur = 0
    total = 0
    for ch in text:
        nxt = pos[ch]
        total += abs(nxt - cur)
        cur = nxt
    return total
`;

export const template = {
  category: 'Simulation',
  pattern: 'Distance between consecutive keys',
  templateName: 'consecutive-key-distance',
  title: 'Total distance to type a string using one finger',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Layout', text: 'Change the position map to the layout in the statement.' },
    { name: 'Start', text: 'Set the starting position to the one the statement gives.' },
  ],
  patterns: [
    { name: 'Position map', text: 'A map gives each character its index in the layout.' },
    { name: 'Walk sum', text: 'The total is the sum of the moves between consecutive characters.' },
  ],
};
