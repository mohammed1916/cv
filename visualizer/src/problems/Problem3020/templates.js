// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pick a subset that forms x, x squared, x to the fourth and back down to x; count the largest such subset.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash map of counts" },
  { number: 128, title: "Longest Consecutive Sequence", relation: "similar_to", pattern: "a chain built from set membership" },
  { number: 2, title: "Longest Chain of Pairs", relation: "general_pattern", pattern: "extend a chain by one step" },
];

const CODE = `def max_power_subset(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    best = 1 if nums else 0
    for x in count:
        if x == 1:
            best = max(best, count[x] if count[x] % 2 else count[x] - 1)
            continue
        length = 0
        v = x
        while v in count and count[v] >= 2:
            length += 2
            v = v * v
        if v in count:
            length += 1
        else:
            length -= 1
        best = max(best, length)
    return best
`;

export const template = {
  category: "Hash Table",
  pattern: "Chain of powers with a count per value",
  templateName: "power-chain-count",
  title: "Maximum number of elements in a subset",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Exponent chain", text: "Change the chain when the subset uses other powers." },
    { name: "Ones", text: "Handle the value one separately, as done here." },
    { name: "Output", text: "Return the subset when asked." },
  ],
  patterns: [
    { name: "Chain by squaring", text: "Each step squares the value, so the chain is short." },
    { name: "Counts matter", text: "A value needs enough copies to climb and descend." },
    { name: "Scan values once", text: "Each distinct value is checked once." },
  ],
};
