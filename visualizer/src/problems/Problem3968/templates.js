// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy-direction method: fixed moves are counted, and each wildcard moves away from zero.

const SIMILAR = [
  { number: 1496, title: 'Path Crossing', relation: 'similar_to', pattern: 'track position after each move' },
  { number: 2265, title: 'Count Nodes Equal to Average of Subtree', relation: 'similar_to', pattern: 'aggregate per step' },
];

const CODE = `def max_manhattan_after_moves(moves):
    x = y = 0
    wild_x = wild_y = 0
    for ch in moves:
        if ch == "L":
            x -= 1
        elif ch == "R":
            x += 1
        elif ch == "U":
            y += 1
        elif ch == "D":
            y -= 1
        else:
            wild_x += 1
    # spend each wildcard on the axis that is already farther from zero
    return abs(x) + abs(y) + wild_x + wild_y
`;

export const template = {
  category: 'Greedy',
  pattern: 'Spend wildcards to grow distance',
  templateName: 'wildcard-direction',
  title: 'Maximum Manhattan distance after all moves',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move letters', text: 'Change the mapping from letters to axis steps.' },
    { name: 'Wildcard choice', text: 'Let each wildcard pick the axis and sign that adds the most distance.' },
    { name: 'Distance', text: 'Use the distance rule the task asks for.' },
  ],
  patterns: [
    { name: 'Fixed plus free', text: 'Fixed moves give a base position; wildcards add freedom.' },
    { name: 'Greedy direction', text: 'Each free move goes the direction that helps most.' },
    { name: 'Absolute value', text: 'Distance from the origin is the sum of absolute coordinates.' },
  ],
};
