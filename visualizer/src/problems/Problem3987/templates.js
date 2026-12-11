export const template = {
  category: 'Greedy',
  pattern: 'Running budget',
  templateName: 'running-budget-with-topups',
  title: 'Running budget with paid top-ups',
  similarProblems: [
    { number: '55', title: 'Jump Game', relation: 'variation_of', pattern: 'Track the farthest reachable index while scanning left to right; running reach replaces the budget.' },
    { number: '45', title: 'Jump Game II', relation: 'similar_to', pattern: 'Scan with a running reach and count the moments you must take another jump.' },
    { number: '134', title: 'Gas Station', relation: 'similar_to', pattern: 'Keep a running fuel balance; when it dips below zero, restart from the next station.' },
    { number: '871', title: 'Minimum Number of Refueling Stops', relation: 'similar_to', pattern: 'Scan stops in order, buying the largest available refuel only when the fuel runs short.' },
  ],
  code: `def process_with_top_ups(values, k):
    MOD = 1_000_000_007
    if not values:
        return 0
    if k < 1:
        raise ValueError("k must be at least 1")
    budget = k
    bought = 0
    cost = 0
    for i in range(len(values)):
        need = values[i]
        while budget < need:
            bought += 1
            cost += bought
            budget += k
        budget -= need
    return cost % MOD
`,
  commonChanges: [
    { name: 'Cost of a top-up', text: 'Here the n-th top-up costs n. Other problems may price it by position, by item, or fix it at a constant.' },
    { name: 'What a top-up adds', text: 'Here each top-up adds k. Other problems add a station fuel amount or the reach of a jump.' },
    { name: 'What is accumulated', text: 'Here the answer is the total of the costs. Jump problems return a count, and station problems return the count of stops bought.' },
    { name: 'Greedy choice when short', text: 'Here any top-up is the same size, so the choice is forced. Refueling problems choose the largest available station first.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'Scan the sequence once, left to right, with index i from 0 to len(values) - 1. Each step reads one value and updates the running state.' },
    { name: 'Recursive call', text: 'Describe the same step as a function solve(i, budget): if i equals the length, return the cost; otherwise pay for the shortfall at i, then call solve(i + 1, budget - values[i]). The loop above is the iterative form of that recursion, so use the loop when depth could be large.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'Look ahead with values[i + 1] only after checking i + 1 < len(values). Look back with values[i - 1] only when i >= 1, so the first and last positions never index outside the list.' },
    { name: 'Null checks', text: 'Return the neutral answer (0 here) when values is None or empty, before any index is read. Check this first.' },
    { name: 'Fallback', text: 'If the input is outside the valid domain, fail loudly rather than guessing. Here k below 1 raises an error, because a top-up of size 0 would loop forever.' },
  ],
}
