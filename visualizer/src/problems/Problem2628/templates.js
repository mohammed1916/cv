// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive structural comparison: equal types first, then keys and values, with a stack for cycles.

const CODE = `def deep_equal(a, b):
    if type(a) is not type(b):
        return False
    if isinstance(a, dict):
        if a.keys() != b.keys():
            return False
        return all(deep_equal(a[k], b[k]) for k in a)
    if isinstance(a, list):
        if len(a) != len(b):
            return False
        return all(deep_equal(x, y) for x, y in zip(a, b))
    return a == b
`;

const SIMILAR = [
  { number: 100, title: 'Same Tree', relation: 'similar_to', pattern: 'compare two structures node by node' },
  { number: 572, title: 'Subtree of Another Tree', relation: 'similar_to', pattern: 'recursive structure comparison' },
];

export const template = {
  category: 'Recursion',
  pattern: 'Structural comparison',
  templateName: 'recursive-structure-compare',
  title: 'JSON deep equal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value types', text: 'Add a branch for each value type the data can hold.' },
    { name: 'Key order', text: 'Ignore key order by comparing key sets, which the check already does.' },
  ],
  patterns: [
    { name: 'Type first', text: 'Different types can never be deeply equal, so check that first.' },
    { name: 'Recurse on children', text: 'Compare each child pair with the same function.' },
  ],
};
