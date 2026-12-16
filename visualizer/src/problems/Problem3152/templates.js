// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count adjacent same-parity pairs with a prefix count, so each query is answered by comparing two prefix values.

const SIMILAR = [
  { number: 303, title: "Range Sum Query - Immutable", relation: "similar_to", pattern: "prefix values answer range queries" },
  { number: 724, title: "Find Pivot Index", relation: "general_pattern", pattern: "prefix sums over positions" },
  { number: 1480, title: "Running Sum of 1d Array", relation: "general_pattern", pattern: "a running prefix" },
];

const CODE = `def special_array(nums, queries):
    bad = [0] * len(nums)
    for i in range(1, len(nums)):
        bad[i] = bad[i - 1] + (1 if nums[i] % 2 == nums[i - 1] % 2 else 0)
    answer = []
    for l, r in queries:
        answer.append(bad[r] - bad[l] == 0)
    return answer
`;

export const template = {
  category: "Prefix Sum",
  pattern: "Prefix count of adjacent bad pairs",
  templateName: "prefix-count-pairs",
  title: "Special array II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rule", text: "Change the adjacent test when the rule is not parity." },
    { name: "Query form", text: "Return counts instead of booleans when asked." },
    { name: "Index", text: "Shift the indices when queries are 1-based." },
  ],
  patterns: [
    { name: "Mark bad pairs", text: "Each adjacent pair is marked once." },
    { name: "Prefix difference", text: "A query checks whether any bad pair lies inside its range." },
    { name: "Constant per query", text: "Two lookups answer each query." },
  ],
};
