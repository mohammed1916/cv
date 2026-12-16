// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A counter closure returns its starting value first, then one more on every later call.

const SIMILAR = [
  { number: 2665, title: "Counter II", relation: "variation_of", pattern: "a closure that returns a value and updates state" },
  { number: 2629, title: "Function Composition", relation: "similar_to", pattern: "functions that return functions" },
  { number: 2632, title: "Curry", relation: "similar_to", pattern: "a closure that collects state across calls" },
];

const CODE = `function makeCounter(n) {
  let current = n
  return function () {
    return current++
  }
}
`;

export const template = {
  category: "JavaScript",
  pattern: "Closure that keeps its own counter",
  templateName: "closure-counter-state",
  title: "Counter closure",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Step size", text: "Change the increment for a counter that steps by a fixed size." },
    { name: "Reset", text: "Add a reset method when the counter can be restarted." },
    { name: "Decrement", text: "Return a decrement function when the counter counts down." },
  ],
  patterns: [
    { name: "Hidden state", text: "The variable lives inside the closure, so callers cannot change it directly." },
    { name: "Return then move", text: "Return the current value, then increase it for the next call." },
    { name: "One closure per counter", text: "Each call to the maker creates an independent counter." },
  ],
};
