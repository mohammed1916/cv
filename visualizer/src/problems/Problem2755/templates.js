// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Copy the first object, then recurse into keys where both sides are objects; otherwise the second value wins.

const SIMILAR = [
  { number: 2692, title: "Make Object Immutable", relation: "similar_to", pattern: "recursion through nested objects" },
  { number: 2633, title: "Convert Object to JSON String", relation: "similar_to", pattern: "walk a nested object" },
  { number: 21, title: "Merge Two Sorted Lists", relation: "general_pattern", pattern: "combine two structures into one" },
];

const CODE = `function deepMerge(a, b) {
  if (!isObject(a) || !isObject(b)) return b
  const out = { ...a }
  for (const key of Object.keys(b)) {
    out[key] = key in a ? deepMerge(a[key], b[key]) : b[key]
  }
  return out
}
`;

export const template = {
  category: "JavaScript",
  pattern: "Recursive merge of nested objects",
  templateName: "deep-merge-recursion",
  title: "Deep merge of two objects",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Arrays", text: "Decide how arrays merge when the statement says so." },
    { name: "Null values", text: "Treat null as a value when it should override." },
    { name: "Copy depth", text: "Copy nested objects too when the input must stay unchanged." },
  ],
  patterns: [
    { name: "Recurse on objects", text: "Only matching nested objects are merged further." },
    { name: "Second wins", text: "A plain value from the second object replaces the first." },
    { name: "Copy first", text: "Copying avoids changing the first input." },
  ],
};
