// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort monsters by strength, precompute coin prefix sums, and binary search how many monsters each hero can beat.

const SIMILAR = [
  { number: 2389, title: "Longest Subsequence With Limited Sum", relation: "similar_to", pattern: "sort and binary search on prefix sums" },
  { number: 1385, title: "Find the Distance Value Between Two Arrays", relation: "general_pattern", pattern: "sorted lists with binary search" },
  { number: 875, title: "Koko Eating Bananas", relation: "general_pattern", pattern: "binary search over a value" },
];

const CODE = `import bisect

def max_coins(power, monsters_strength, monsters_coins):
    order = sorted(range(len(monsters_strength)), key=lambda i: monsters_strength[i])
    strength = [monsters_strength[i] for i in order]
    prefix = [0]
    for i in order:
        prefix.append(prefix[-1] + monsters_coins[i])
    answer = []
    for p in power:
        j = bisect.bisect_right(strength, p)
        answer.append(prefix[j])
    return answer
`;

export const template = {
  category: "Binary Search",
  pattern: "Sort, prefix sums, binary search",
  templateName: "sorted-prefix-binary-search",
  title: "Maximum coins heroes can collect",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Beat rule", text: "Change bisect side when equal strength must be beaten." },
    { name: "Query form", text: "Return only the top hero when asked." },
    { name: "Modulus", text: "Reduce the sums when the answer is large." },
  ],
  patterns: [
    { name: "Sort once", text: "Sorting makes every hero's reach a prefix." },
    { name: "Prefix coins", text: "Prefix sums give the coin total of any prefix in one lookup." },
    { name: "Binary search per hero", text: "Each hero finds its boundary in logarithmic time." },
  ],
};
