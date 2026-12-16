// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Freeze an object and every nested object inside it, so later writes are rejected at any depth.

const SIMILAR = [
  { number: 2755, title: "Deep Merge of Two Objects", relation: "similar_to", pattern: "recursion into nested objects" },
  { number: 2715, title: "Timeout Cancellation", relation: "general_pattern", pattern: "a wrapper that changes an object" },
  { number: 2633, title: "Convert Object to JSON String", relation: "similar_to", pattern: "walk a nested object" },
];

const CODE = `function makeImmutable(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  for (const key of Object.keys(obj)) {
    makeImmutable(obj[key])
  }
  return Object.freeze(obj)
}
`;

export const template = {
  category: "JavaScript",
  pattern: "Recursive freeze of nested objects",
  templateName: "deep-freeze-recursion",
  title: "Make object immutable",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Arrays", text: "Freeze array items the same way; the walk already covers them." },
    { name: "Shallow only", text: "Stop the recursion at one level when deep freezing is not wanted." },
    { name: "Cycles", text: "Track visited objects when the input can refer back to itself." },
  ],
  patterns: [
    { name: "Children first", text: "Nested objects are frozen before their parent." },
    { name: "Recursion stops at values", text: "Primitive values need no freezing." },
    { name: "Freeze returns the object", text: "The frozen object is returned for direct use." },
  ],
};
