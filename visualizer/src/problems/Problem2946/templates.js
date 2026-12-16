// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the modular shift check: a cyclic shift by k matches when the row equals its rotation.

const SIMILAR = [
  { number: 189, title: 'Rotate Array', relation: 'similar_to', pattern: 'shift by k modulo the length' },
];

const CODE = `def are_similar(mat, k):
    for r, row in enumerate(mat):
        n = len(row)
        s = k % n                          # shifts repeat every n steps
        if r % 2 == 0:
            shifted = row[s:] + row[:s]    # even rows shift left
        else:
            shifted = row[-s:] + row[:-s] if s else row   # odd rows shift right
        if shifted != row:
            return False
    return True
`;

export const template = {
  category: 'Arrays',
  pattern: 'Cyclic shift modulo length',
  templateName: 'cyclic-shift-compare',
  title: 'Matrix similarity after cyclic shifts',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change the sign of the shift when rows move in the other direction.' },
    { name: 'Shift rule', text: 'Compare with the rotated row instead of the original when the rule changes.' },
  ],
  patterns: [
    { name: 'Reduce shift', text: 'Shift by k modulo the row length so large k is cheap.' },
    { name: 'Compare rotation', text: 'A row matches when it equals its own rotation.' },
  ],
};
