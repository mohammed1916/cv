// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the circular step sum: each digit moves the dial the shortest way round from the current position.

const SIMILAR = [
  { number: 1450, title: 'Number of Students Doing Homework at a Given Time', relation: 'similar_to', pattern: 'running state updated per item' },
  { number: 2037, title: 'Minimum Number of Moves to Seat Everyone', relation: 'similar_to', pattern: 'sum of distances on a line' },
];

const CODE = `def min_rotations(s):
    current = 0
    total = 0
    for ch in s:
        d = int(ch)
        forward = (d - current) % 10
        backward = (current - d) % 10
        total += min(forward, backward)
        current = d
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Shortest step on a circle',
  templateName: 'circular-step-sum',
  title: 'Minimum rotations to dial a number I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Circle size', text: 'Change the modulus to the number of positions on the dial.' },
    { name: 'Direction', text: 'Allow only one direction when the task restricts movement.' },
    { name: 'Start', text: 'Begin from a different position.' },
  ],
  patterns: [
    { name: 'Shortest way round', text: 'Take the smaller of the two directions on a circle.' },
    { name: 'Running position', text: 'Each digit starts where the last one ended.' },
    { name: 'Modulo distance', text: 'Modulo gives the clockwise distance.' },
  ],
};
