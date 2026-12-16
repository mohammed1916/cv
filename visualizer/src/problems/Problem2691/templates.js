// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 2629, title: "Function Composition", relation: "general_pattern", pattern: "build a result by applying functions in order" },
  { number: 2703, title: "Return Length of Arguments Passed", relation: "general_pattern", pattern: "read the arguments without changing them" },
];

const CODE = "function immutableUpdate(obj, edits) {\n  const copy = structuredClone(obj);\n  for (const [path, value] of edits) {\n    setAt(copy, path, value);     // change only the copy\n  }\n  return copy;\n}\n";

export const template = {
  category: "JavaScript",
  pattern: "Apply assignments to a copy",
  templateName: "immutable-assign-copy",
  title: "Immutability Helper",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Copy first", text: "The input object is never changed." },
    { name: "Path edits", text: "Each edit names a path and a new value." },
    { name: "Nested paths", text: "Missing parents are created on the copy." },
  ],
  patterns: [
    { name: "Copy on write", text: "Make the copy before the first change." },
    { name: "Ordered edits", text: "Apply edits in the given order." },
    { name: "Shared data", text: "Unchanged parts can stay shared." },
  ],
};
