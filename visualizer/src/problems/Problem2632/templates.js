// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Collect arguments across several calls until enough have arrived, then run the function once.

const SIMILAR = [
  { number: 2629, title: "Function Composition", relation: "similar_to", pattern: "functions that call other functions" },
  { number: 2620, title: "Counter", relation: "similar_to", pattern: "a closure that keeps state" },
  { number: 2665, title: "Counter II", relation: "general_pattern", pattern: "state kept between calls" },
];

const CODE = `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args)
    return (...more) => curried(...args, ...more)
  }
}
`;

export const template = {
  category: "JavaScript",
  pattern: "Curried calls collect arguments until ready",
  templateName: "curry-collect-args",
  title: "Curry",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Arity", text: "Use a fixed count instead of fn.length when the arity is set another way." },
    { name: "Partial calls", text: "Return values differently when a partial call should finish early." },
    { name: "Sample function", text: "Swap the sample function; the curry logic does not change." },
  ],
  patterns: [
    { name: "Gather until ready", text: "Arguments accumulate until the count is met." },
    { name: "Closure per stage", text: "Each partial call returns a function that remembers the arguments so far." },
    { name: "Run once", text: "The original function runs only when all arguments are present." },
  ],
};
