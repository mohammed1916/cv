// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template toggles each index for every operation and counts the final on positions with a difference array.

const SIMILAR = [
  { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'similar_to', pattern: 'a difference array records range updates' },
];

const CODE = `def toggled_bulbs(n, ranges):
    diff = [0] * (n + 1)
    for lo, hi in ranges:             # toggle each bulb in the inclusive range
        diff[lo] ^= 1
        diff[hi + 1] ^= 1
    state = 0
    out = []
    for i in range(n):
        state ^= diff[i]
        out.append(state)
    return out
`;

export const template = {
  category: 'Difference Array',
  pattern: 'Toggle ranges with differences',
  templateName: 'toggle-difference-array',
  title: 'Toggle light bulbs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Update', text: 'Change the toggle to add, set or flip according to the statement.' },
    { name: 'Query', text: 'Answer count queries with prefix sums over the same difference array.' },
  ],
  patterns: [
    { name: 'Range by ends', text: 'A range update changes only two entries of the difference array.' },
    { name: 'Prefix scan', text: 'A running XOR or sum turns the differences into the final states.' },
  ],
};
