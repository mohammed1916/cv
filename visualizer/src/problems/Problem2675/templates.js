// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2625, title: 'Flatten Deeply Nested Array', relation: 'similar_to', pattern: 'recurse through nesting and emit the leaves' },
  { number: 2705, title: 'Compact Object', relation: 'similar_to', pattern: 'walk a nested JSON value recursively and rebuild it' },
];

const CODE = `def to_matrix(arr):
    rows = [flatten(item) for item in arr]
    columns = sorted({key for row in rows for key in row})
    return [columns] + [[row.get(key, "") for key in columns] for row in rows]

def flatten(value, prefix="", out=None):
    if out is None:
        out = {}
    if isinstance(value, dict):
        for key in value:
            flatten(value[key], f"{prefix}.{key}" if prefix else key, out)
    elif isinstance(value, list):
        for i, item in enumerate(value):
            flatten(item, f"{prefix}.{i}" if prefix else str(i), out)
    else:
        out[prefix] = value
    return out
`;

export const template = {
  category: 'Recursion',
  pattern: 'Flatten, collect columns, fill gaps',
  templateName: 'flatten-then-matrix',
  title: 'Turn a list of nested objects into a table',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Separator', text: 'Change the dot to another separator in the key path.' },
    { name: 'Missing cell', text: 'Change the default for a missing cell as the output requires.' },
    { name: 'Depth limit', text: 'Stop descending at a set depth and keep the object as a value.' },
  ],
  patterns: [
    { name: 'Path as the key', text: 'A flattened key records the route through the nesting.' },
    { name: 'Columns from every row', text: 'The header is the union of all keys, not the first row alone.' },
    { name: 'Default for gaps', text: 'Rows without a key read a default in that column.' },
  ],
};
