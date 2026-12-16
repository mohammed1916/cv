// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'net position from signed moves' },
  { number: 1041, title: 'Robot Bounded In Circle', relation: 'similar_to', pattern: 'follow a list of moves and judge the final position' },
];

const CODE = `def furthest_from_origin(moves):
    left = moves.count("L")
    right = moves.count("R")
    free = len(moves) - left - right      # a blank can count as either direction
    return abs(right - left) + free
`;

export const template = {
  category: 'Math',
  pattern: 'Net displacement with free steps',
  templateName: 'net-displacement-free',
  title: 'Furthest reachable point with flexible steps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Symbols', text: 'Change the symbols counted if the moves use other letters.' },
    { name: 'Step size', text: 'Multiply the net steps by the size of each move.' },
    { name: 'Path versus end', text: 'Track the running position if the furthest point along the way matters.' },
  ],
  patterns: [
    { name: 'Net count', text: 'The position is the right steps minus the left steps.' },
    { name: 'Free steps add distance', text: 'A flexible step can always go the same way as the net direction.' },
    { name: 'Absolute value', text: 'Distance from the origin ignores the side.' },
  ],
};
