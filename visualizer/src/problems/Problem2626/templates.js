// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: fold over an array. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2634, title: "Filter Elements from Array", relation: "similar_to", pattern: "a callback applied across items" },
  { number: 2635, title: "Apply Transform Over Each Element in Array", relation: "similar_to", pattern: "a callback mapped over items" },
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "similar_to", pattern: "a recursive walk over items" },
];

const CODE = "def reduce_nums(nums, fn, init):\n    accum = init\n    for curr in nums:\n        accum = fn(accum, curr)\n    return accum\n";

export const template = {
  category: "Functions",
  pattern: "Fold over an array",
  templateName: "fold-over-array",
  title: "Array Reduce Transformation",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Accumulator", text: "Start from an initial value and combine each element." },
    { name: "Empty array", text: "An empty array returns the initial value." },
    { name: "Callback", text: "The callback receives the accumulator and the current value." },
  ],
  patterns: [
    { name: "Left to right", text: "The fold visits elements in order." },
    { name: "Carry the result", text: "Each step passes the result to the next." },
  ],
};
