// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group equal values of the first array and, for each second value, add the groups whose value is divisible by the second value times k.

const SIMILAR = [
  { number: 3162, title: "Find the Number of Good Pairs I", relation: "variation_of", pattern: "the same count with smaller limits" },
  { number: 1010, title: "Pairs of Songs With Total Durations Divisible by 60", relation: "similar_to", pattern: "count pairs by remainder" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash map of counts" },
];

const CODE = `def good_pairs(nums1, nums2, k):
    count = {}
    for x in nums1:
        count[x] = count.get(x, 0) + 1
    total = 0
    for y in nums2:
        step = y * k
        for x, c in count.items():
            if x % step == 0:
                total += c
    return total
`;

export const template = {
  category: "Hash Table",
  pattern: "Group by value and count divisible multiples",
  templateName: "grouped-divisible-count",
  title: "Find the number of good pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Divisor", text: "Change the divisor when the rule is different." },
    { name: "Loop bound", text: "Iterate over multiples when values are small." },
    { name: "Output", text: "Return pairs by index when asked." },
  ],
  patterns: [
    { name: "Group equal values", text: "Equal values share the same count." },
    { name: "Divisible lookup", text: "Each second value checks groups, not every pair." },
    { name: "Scale the divisor", text: "Multiplying by k moves the test to one number." },
  ],
};
