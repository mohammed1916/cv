// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Binary search the alloy count: for a fixed count, check whether some machine can buy the missing metal within budget.

const SIMILAR = [
  { number: 875, title: "Koko Eating Bananas", relation: "similar_to", pattern: "search for the smallest feasible value" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "similar_to", pattern: "search for the smallest feasible capacity" },
  { number: 410, title: "Split Array Largest Sum", relation: "general_pattern", pattern: "binary search with a check" },
];

const CODE = `def max_alloys(n, k, budget, composition, stock, cost):
    def feasible(x):
        for m in range(k):
            need = 0
            for metal in range(n):
                short = max(0, composition[m][metal] * x - stock[metal])
                need += short * cost[metal]
            if need <= budget:
                return True
        return False
    lo, hi = 0, 2 * 10**8
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if feasible(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
`;

export const template = {
  category: "Binary Search",
  pattern: "Binary search on the answer with a feasibility check",
  templateName: "search-answer-feasible",
  title: "Maximum number of alloys",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Limit", text: "Change hi when the statement sets a smaller bound." },
    { name: "Cost model", text: "Change the shortage cost when buying is priced differently." },
    { name: "Output", text: "Return the machine when the statement asks which one." },
  ],
  patterns: [
    { name: "Search the answer", text: "The alloy count is monotone, so it can be searched." },
    { name: "Check one count", text: "For a fixed count, each machine is tested once." },
    { name: "Upper bound", text: "A safe upper limit keeps the search short." },
  ],
};
