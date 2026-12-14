// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "${PY.join('\\n')}\\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "make-the-prefix-sum-non-negative",
  title: "Make the Prefix Sum Non-negative",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Read values in order and keep a running sum; whenever it dips below zero, move the most negative value read so far to the end." }],
};
