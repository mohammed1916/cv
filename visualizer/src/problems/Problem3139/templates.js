// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def min_cost_to_equalize(nums, cost1, cost2):\n    top = max(nums)\n    n = len(nums)\n    value_sum = sum(nums)\n    low = min(nums)\n    balance = None\n    for t in range(top, 3 * top + 4):\n        biggest = t - low\n        total = n * t - value_sum\n        if 2 * biggest <= total:\n            balance = t\n            break\n    candidates = {top, top + 1, top + 2}\n    if balance is not None:\n        candidates |= {balance - 1, balance, balance + 1, balance + 2}\n    best = None\n    for target in sorted(c for c in candidates if c >= top):\n        deficits = [target - x for x in nums]\n        total = sum(deficits)\n        biggest = max(deficits)\n        pairs = min(total // 2, total - biggest)\n        singles_only = total * cost1\n        paired = pairs * cost2 + (total - 2 * pairs) * cost1\n        cost = min(singles_only, paired)\n        if best is None or cost < best:\n            best = cost\n    return best % 1000000007\n";

export const template = {
  category: "Array",
  pattern: "Array + Math",
  templateName: "minimum-cost-to-equalize-array",
  title: "Minimum Cost to Equalize Array",
  similarProblems: [
    { number: 2448, title: 'Minimum Cost to Make Array Equal', relation: 'similar_to', pattern: 'pick a target and sum the cost to reach it' },
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'cost grows with the distance to the target' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Pair cost', text: 'If a paired step costs at least double a single step, singles are always better.' },
    { name: 'Targets', text: 'Try the maximum and a few values above it, since the best target may be larger.' },
  ],
  patterns: [
    { name: 'Deficit', text: 'Compute how far every value is below the target.' },
    { name: 'Pair and single', text: 'Pair as many steps as possible, then pay singles for the leftover.' },
  ],
};
