// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each operation can raise the number by two, so the answer is num plus twice t.

const SIMILAR = [
  // Only loose matches exist: both answers are closed-form results of a fixed rule per step.
  { number: 1688, title: "Count of Matches in Tournament", relation: "similar_to", pattern: "a closed-form count instead of a simulation" },
  { number: 2582, title: "Pass the Pillow", relation: "similar_to", pattern: "a fixed step per second, solved with a formula" },
];

const CODE = `def max_achievable(num, t):
    return num + 2 * t
`;

export const template = {
  category: "Math",
  pattern: "Add a fixed step per operation",
  templateName: "linear-step-formula",
  title: "Find the maximum achievable number",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Step size", text: "Change the multiplier when each step adds another amount." },
    { name: "Bounds", text: "Add a clamp when the value has an upper limit." },
    { name: "Proof", text: "Show the reasoning with one example case." },
  ],
  patterns: [
    { name: "Closed form", text: "One formula replaces a loop." },
    { name: "Per step gain", text: "Each operation adds a fixed gain." },
    { name: "Check the extreme", text: "The best case uses every operation in the same way." },
  ],
};
