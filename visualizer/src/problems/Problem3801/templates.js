// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_cost_to_merge_sorted_lists(lists):\n    m = len(lists)\n    full = (1 << m) - 1\n\n    def members(mask):\n        vals = []\n        for i in range(m):\n            if (mask >> i) & 1:\n                vals.extend(lists[i])\n        return sorted(vals)\n\n    def median(vals):\n        return vals[(len(vals) - 1) // 2]\n\n    cost = [0] * (full + 1)\n    for mask in range(1, full + 1):\n        if (mask & (mask - 1)) == 0:\n            continue\n        best = None\n        sub = (mask - 1) & mask\n        while sub > 0:\n            other = mask ^ sub\n            if sub > other:\n                a = members(sub)\n                b = members(other)\n                c = cost[sub] + cost[other] + len(a) + len(b) + abs(median(a) - median(b))\n                if best is None or c < best:\n                    best = c\n            sub = (sub - 1) & mask\n        cost[mask] = best\n    return cost[full]\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "minimum-cost-to-merge-sorted-lists",
  title: "Minimum Cost to Merge Sorted Lists",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Every merge history is a binary split of the lists, so a subset dynamic program finds the cheapest merge order." }],
};
