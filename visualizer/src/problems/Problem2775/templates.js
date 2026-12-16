// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2705, title: 'Compact Object', relation: 'similar_to', pattern: 'rebuild a nested JSON value by applying one rule to each child' },
  { number: 2823, title: 'Deep Object Filter', relation: 'similar_to', pattern: 'recurse through nested objects and arrays, deciding what each leaf becomes' },
];

const CODE = `def undefined_to_null(value, is_marker):
    if is_marker(value):
        return None
    if isinstance(value, list):
        return [undefined_to_null(v, is_marker) for v in value]
    if isinstance(value, dict):
        return {k: undefined_to_null(v, is_marker) for k, v in value.items()}
    return value
`;

export const template = {
  category: 'Recursion',
  pattern: 'Recursive rewrite of a nested value',
  templateName: 'recursive-marker-rewrite',
  title: 'Replace a marker with null throughout a nested value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Marker', text: 'Change the test that recognises the marker.' },
    { name: 'Replacement', text: 'Substitute any fixed value instead of null.' },
    { name: 'Shared references', text: 'Copy the containers as above so the original is not changed.' },
  ],
  patterns: [
    { name: 'Same rule at each level', text: 'Lists and maps reuse the same function on their children.' },
    { name: 'Leaves decide', text: 'Only leaves can be the marker, so containers pass through.' },
    { name: 'Build a new value', text: 'The result is a fresh copy, not a change to the input.' },
  ],
};
