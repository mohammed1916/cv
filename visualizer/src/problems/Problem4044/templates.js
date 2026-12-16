// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rotation-check scan: a rotation is good when its circular pattern matches the rule at every position.

const SIMILAR = [
  { number: 796, title: 'Rotate String', relation: 'similar_to', pattern: 'every rotation is a shift of the string' },
  { number: 189, title: 'Rotate Array', relation: 'similar_to', pattern: 'rotation by an offset' },
];

const CODE = `def count_good_rotations(s, is_good):
    n = len(s)
    count = 0
    for shift in range(n):
        t = s[shift:] + s[:shift]
        if is_good(t):
            count += 1
    return count
`;

export const template = {
  category: 'Strings',
  pattern: 'Test every rotation',
  templateName: 'rotation-test-all',
  title: 'Count good cyclic rotations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Good rule', text: 'Replace the is_good test with the rule the task gives.' },
    { name: 'Distinct', text: 'Count distinct rotations when the string repeats.' },
    { name: 'Length', text: 'Limit the rotations to a range when the task asks for it.' },
  ],
  patterns: [
    { name: 'All rotations', text: 'Each shift gives one candidate.' },
    { name: 'Predicate', text: 'The check is separated so it can change without rewriting the loop.' },
    { name: 'Count good', text: 'Add one for each rotation that passes.' },
  ],
};
