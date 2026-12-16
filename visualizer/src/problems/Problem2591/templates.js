// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy budget fill: give everyone a minimum, then add the most eights the budget allows.

const SIMILAR = [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'give the smallest portions to the most children first' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def max_eights(money, children):
    if money < children:
        return -1
    money -= children               # every child needs at least 1
    eights = min(children, money // 7)
    if money - 7 * eights == 3 and children - eights == 1:
        eights -= 1                  # avoid one child getting exactly 4 after the split
    if eights == children and money > 0:
        return children - 1
    return eights
`;

export const template = {
  category: 'Greedy',
  pattern: 'Minimum then fill',
  templateName: 'minimum-then-greedy-fill',
  title: 'Distribute money to maximum children',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Minimum per child', text: 'Change the minimum amount subtracted before the greedy fill.' },
    { name: 'Target value', text: 'Change the value that gets maximum counts, and adjust the remainder test to match.' },
  ],
  patterns: [
    { name: 'Reserve the minimum', text: 'Subtract each person minimum first, so the rest is free to distribute.' },
    { name: 'Edge cases at the boundary', text: 'Check the remainder that would leave a child one unit short.' },
  ],
};
