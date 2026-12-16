// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1521, title: "Find a Value of a Mysterious Function Closest to Target", relation: "similar_to", pattern: "keep the distinct bitwise results of subarrays ending at each index" },
  { number: 898, title: "Bitwise ORs of Subarrays", relation: "similar_to", pattern: "distinct OR values per ending index stay few" },
];

const CODE = `def closest_or_to_k(nums, k):
    best = float("inf")
    ors = set()                          # distinct OR values of subarrays ending here
    for v in nums:
        ors = {x | v for x in ors} | {v}
        for x in ors:
            best = min(best, abs(x - k))
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Distinct bitwise results per end',
  templateName: 'distinct-bitwise-ends',
  title: 'Find subarray with bitwise OR closest to k',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Operator", text: "Use AND or XOR when the statement changes the operator; AND values shrink, OR values grow." },
    { name: "Target", text: "Report the subarray or its length, not only the distance, if asked." },
    { name: "Early stop", text: "For OR, the values only grow, so a scan can stop once the value passes the target and keeps growing." },
  ],
  patterns: [
    { name: "Few distinct values", text: "An OR only gains bits, so at most about thirty distinct values end at each index." },
    { name: "Carry forward", text: "OR each stored value with the new item and add the item alone." },
    { name: "Track the gap", text: "Compare every stored value to k and keep the smallest difference." },
  ],
};
