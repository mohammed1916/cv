// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "general_pattern", pattern: "extend an array with a helper method" },
  { number: 2634, title: "Filter Elements from Array", relation: "general_pattern", pattern: "wrap array methods with a predicate" },
];

const CODE = "Array.prototype.last = function () {\n  return this.length ? this[this.length - 1] : -1;\n};\n";

export const template = {
  category: "JavaScript",
  pattern: "Extend an array prototype",
  templateName: "prototype-extension",
  title: "Array Prototype Last",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Empty array", text: "An empty array returns minus one." },
    { name: "Read only", text: "The method reads the last item and does not change the array." },
    { name: "Prototype", text: "Adding a method makes it available on every array." },
  ],
  patterns: [
    { name: "Method on prototype", text: "Add the behaviour once, use it on every array." },
    { name: "Guard empty", text: "Check the length before indexing." },
    { name: "No mutation", text: "Read-only helpers keep input safe." },
  ],
};
