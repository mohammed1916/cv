// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the iterate-until-repeat method: apply a step function again and again,
// remember every value produced, and stop when the process reaches its goal or revisits a value.

const SIMILAR = [
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'repeat a step and detect that the walk has returned to a place it has been' },
  { number: 287, title: 'Find the Duplicate Number', relation: 'variation_of', pattern: 'the same cycle detection on a function defined by array values, located with a fast and slow pointer' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set of values already produced turns a repeat into an immediate answer' },
];

const CODE = `def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1
`;

export const template = {
  category: 'Hashing',
  pattern: 'Iterate a step until a goal or a repeat',
  templateName: 'iterate-until-repeat',
  title: 'Happy number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step function', text: 'Change how the next value is produced (digit squares, a rule on an array, a pointer move); the loop and the seen set stay the same.' },
    { name: 'Goal test', text: 'Change the stopping value or condition; the answer is decided by whether the goal is reached before a repeat.' },
    { name: 'Cycle-free storage', text: 'When memory must be constant, replace the seen set with two pointers moving at different speeds to detect the same repeat.' },
  ],
  patterns: [
    { name: 'Repeat means no progress', text: 'If a value appears twice, the same steps will run forever, so the process can stop with a definite answer.' },
    { name: 'Check before recording', text: 'The goal test runs before the value is added, so reaching 1 ends the process without needing to store it.' },
    { name: 'Remember what was produced', text: 'A set of produced values turns the question of whether a cycle exists into a constant-time membership check.' },
  ],
};
