// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 2634, title: "Filter Elements from Array", relation: "general_pattern", pattern: "wrap a value in a helper that returns a result" },
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "general_pattern", pattern: "return a helper object with methods" },
];

const CODE = "function expect(value) {\n  return {\n    toBe(other) {\n      if (value !== other) throw new Error('Not Equal');\n      return true;\n    },\n    notToBe(other) {\n      if (value === other) throw new Error('Equal');\n      return true;\n    },\n  };\n}\n";

export const template = {
  category: "JavaScript",
  pattern: "Expect helper with a thrown error",
  templateName: "expect-helper-closure",
  title: "To Be Or Not To Be",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two checks", text: "One helper offers the equal and not-equal checks." },
    { name: "Failure", text: "A failed check throws an error." },
    { name: "Closure", text: "The helper keeps the value it was given." },
  ],
  patterns: [
    { name: "Closure over value", text: "A function keeps its input for later calls." },
    { name: "Method object", text: "Return several checks in one object." },
    { name: "Fail loudly", text: "Throw when a rule breaks." },
  ],
};
