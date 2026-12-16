// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rotation scan with an equal-pair count: for each rotation, count adjacent equal pairs.

const SIMILAR = [
  { number: 796, title: 'Rotate String', relation: 'similar_to', pattern: 'every rotation is a shift of the string' },
  { number: 1539, title: 'Kth Missing Positive Number', relation: 'similar_to', pattern: 'count positions with a property' },
];

const CODE = `def count_rotations(s, k):
    n = len(s)
    answer = 0
    for shift in range(n):
        t = s[shift:] + s[:shift]
        equal = sum(1 for i in range(n) if t[i] == t[(i + 1) % n])
        if equal == k:
            answer += 1
    return answer
`;

export const template = {
  category: 'Strings',
  pattern: 'Rotation with a pair count',
  templateName: 'rotation-pair-count',
  title: 'Count rotations with exactly k equal adjacent pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the adjacency test that counts a pair.' },
    { name: 'Circular', text: 'Use the wrap-around pair only when the task treats the string as a cycle.' },
    { name: 'Distinct rotations', text: 'Count each distinct rotation once when the string repeats.' },
  ],
  patterns: [
    { name: 'Rotate and count', text: 'Each rotation is built and checked on its own.' },
    { name: 'Circular pairs', text: 'The last character is adjacent to the first.' },
    { name: 'Exact count', text: 'Compare the pair count with the target exactly.' },
  ],
};
