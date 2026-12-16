// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Write a value as compact JSON text by visiting arrays, objects and leaves recursively.

const CODE = `function jsonString(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value)
  if (Array.isArray(value)) return '[' + value.map(jsonString).join(',') + ']'
  return '{' + Object.keys(value).map(k => JSON.stringify(k) + ':' + jsonString(value[k])).join(',') + '}'
}
`;

const SIMILAR = [
  { number: 2628, title: 'JSON Deep Equal', relation: 'general_pattern', pattern: 'recursion over arrays, objects and leaves' },
  { number: 2727, title: 'Is Object Empty', relation: 'general_pattern', pattern: 'inspect JSON-like values' },
];

export const template = {
  category: 'JavaScript',
  pattern: 'Recursive serialisation',
  templateName: 'recursive-serialise',
  title: 'Convert Object to JSON String',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value kinds', text: 'Strings, numbers, booleans and null are leaves.' },
    { name: 'Arrays', text: 'Items are written in order.' },
    { name: 'Objects', text: 'Keys are quoted and written in order.' },
  ],
  patterns: [
    { name: 'Recursion', text: 'Each container calls the same function for its children.' },
    { name: 'Leaf base case', text: 'Primitive values use the built-in encoder.' },
    { name: 'Compact form', text: 'No spaces are added.' },
  ],
};
