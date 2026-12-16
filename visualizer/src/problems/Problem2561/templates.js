// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Mismatched fruit pairs are swapped at the cheaper of their two costs, or routed through the cheapest fruit overall when that is cheaper.

const SIMILAR = [
  { number: 2569, title: "Handling Sum Queries After Update", relation: "general_pattern", pattern: "counts and sums over a fixed set" },
  { number: 1196, title: "How Many Apples Can You Put into the Basket", relation: "general_pattern", pattern: "sort and take the cheapest first" },
  { number: 881, title: "Boats to Save People", relation: "similar_to", pattern: "sorted pairing with a limit" },
];

const CODE = `def min_cost_rearrange(a, b):
    count = {}
    for x in a:
        count[x] = count.get(x, 0) + 1
    for x in b:
        count[x] = count.get(x, 0) - 1
    if any(v % 2 for v in count.values()):
        return -1
    cheapest = min(count)
    extra, cost = [], 0
    for v, diff in count.items():
        for _ in range(abs(diff) // 2):
            extra.append(v)
    extra.sort()
    half = len(extra) // 2
    for i in range(half):
        cost += min(extra[i], 2 * cheapest)
    return cost
`;

export const template = {
  category: "Greedy",
  pattern: "Cheapest swap route for mismatched pairs",
  templateName: "cheapest-swap-route",
  title: "Rearranging fruits with the cheapest swaps",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Swap cost", text: "Change the route cost when a swap has another price." },
    { name: "Parity", text: "Return -1 when counts cannot balance." },
    { name: "Multiple items", text: "Use the same route for other items with a fixed cost." },
  ],
  patterns: [
    { name: "Net count", text: "Count the difference per value first." },
    { name: "Half the mismatch", text: "Each swap fixes two mismatched items." },
    { name: "Cheapest detour", text: "A detour through the cheapest value is used only when cheaper." },
  ],
};
