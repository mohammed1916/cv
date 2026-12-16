// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check each triple of distinct positions, count how many values divide the sum, and keep the triples with exactly one.

const SIMILAR = [
  { number: 15, title: "3Sum", relation: "similar_to", pattern: "three positions chosen by order" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a pair check with a hash table" },
  { number: 532, title: "K-diff Pairs in an Array", relation: "general_pattern", pattern: "count tuples that satisfy a rule on values" },
];

const CODE = `def single_divisor_triplets(nums):
    n = len(nums)
    answer = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                total = nums[i] + nums[j] + nums[k]
                hits = sum(1 for v in (nums[i], nums[j], nums[k]) if total % v == 0)
                if hits == 1:
                    answer += 6          # the positions are ordered in six ways
    return answer
`;

export const template = {
  category: "Enumeration",
  pattern: "Triple scan with a divisibility count",
  templateName: "triple-divisibility-count",
  title: "Count triples with exactly one divisor",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Triple size", text: "Change the number of positions when the statement uses pairs or quadruples." },
    { name: "Order", text: "Multiply by the permutation count only when the positions are unordered." },
    { name: "Divisibility test", text: "Change the test when the rule is a remainder check." },
  ],
  patterns: [
    { name: "Ordered triples", text: "Choose positions in increasing order to count each set once." },
    { name: "Count hits", text: "Count how many of the three values divide the sum." },
    { name: "Scale by permutations", text: "Each valid set contributes its permutation count." },
  ],
};
