// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 100, title: 'Same Tree', relation: 'similar_to', pattern: 'compare two trees together, recursing into matching children' },
  { number: 2705, title: 'Compact Object', relation: 'similar_to', pattern: 'recurse through a nested JSON value by kind' },
];

const CODE = `def diff(a, b, path="", out=None):
    if out is None:
        out = {}
    if isinstance(a, dict) and isinstance(b, dict):
        for k in a:
            if k in b:
                diff(a[k], b[k], f"{path}.{k}" if path else k, out)
    elif isinstance(a, list) and isinstance(b, list):
        for i in range(min(len(a), len(b))):
            diff(a[i], b[i], f"{path}.{i}" if path else str(i), out)
    elif a != b:
        out[path] = [a, b]
    return out
`;

export const template = {
  category: 'Recursion',
  pattern: 'Recursive compare with paths',
  templateName: 'recursive-diff-paths',
  title: 'Differences between two nested objects',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Missing keys', text: 'Record a key present on one side only by adding it to the output.' },
    { name: 'Array length', text: 'Report extra items when the arrays differ in length.' },
    { name: 'Output shape', text: 'Return a list of changes instead of a map when order matters.' },
  ],
  patterns: [
    { name: 'Compare by kind', text: 'Containers and leaves are handled by different rules.' },
    { name: 'Path as the address', text: 'The path records where each difference lives.' },
    { name: 'Recurse only on shared keys', text: 'Keys present on both sides are the only ones that can be compared deeply.' },
  ],
};
