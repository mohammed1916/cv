// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best subsequence ending at each value" },
  { number: 2370, title: "Longest Ideal Subsequence", relation: "similar_to", pattern: "best length stored per last value" },
  { number: 3177, title: "Find the Maximum Length of a Good Subsequence II", relation: "similar_to", pattern: "same rule with larger limits" },
];

const CODE = `def max_good_subsequence(nums, limit):
    # best[v][c] = longest good subsequence ending with value v using c changes
    best = {}
    for v in nums:
        options = {}
        for (last, used), length in list(best.items()):
            key = (last, used)
            options[key] = max(options.get(key, 0), length)
        best_here = {}
        for (last, used), length in options.items():
            step = (length + 1)
            if last == v:
                best_here[(v, used)] = max(best_here.get((v, used), 0), step)
            elif used < limit:
                best_here[(v, used + 1)] = max(best_here.get((v, used + 1), 0), step)
        for key, length in best_here.items():
            best[key] = max(best.get(key, 0), length)
        best[(v, 0)] = max(best.get((v, 0), 0), 1)
    return max(best.values(), default=0)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Subsequence with a budget of changes',
  templateName: 'subsequence-budget-dp',
  title: 'Find the maximum length of a good subsequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Budget", text: "Change k to the allowed number of changes in the statement." },
    { name: "Good rule", text: "Change the test that says two neighbours are acceptable together." },
    { name: "Larger limits", text: "Track the best length per value and per budget, plus the best of each budget, to avoid scanning all earlier values." },
  ],
  patterns: [
    { name: "State by last value", text: "Track the best length per last value and per number of changes used." },
    { name: "Spend the budget", text: "A change is spent only when neighbours differ." },
    { name: "Take the maximum", text: "The answer is the best length over all values and budgets." },
  ],
};
