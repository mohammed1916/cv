// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def minimum_cost_to_merge_sorted_lists(lists):\n    m = len(lists)\n    full = (1 << m) - 1\n\n    def members(mask):\n        vals = []\n        for i in range(m):\n            if (mask >> i) & 1:\n                vals.extend(lists[i])\n        return sorted(vals)\n\n    def median(vals):\n        return vals[(len(vals) - 1) // 2]\n\n    cost = [0] * (full + 1)\n    for mask in range(1, full + 1):\n        if (mask & (mask - 1)) == 0:\n            continue\n        best = None\n        sub = (mask - 1) & mask\n        while sub > 0:\n            other = mask ^ sub\n            if sub > other:\n                a = members(sub)\n                b = members(other)\n                c = cost[sub] + cost[other] + len(a) + len(b) + abs(median(a) - median(b))\n                if best is None or c < best:\n                    best = c\n            sub = (sub - 1) & mask\n        cost[mask] = best\n    return cost[full]\n";

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Subset DP for merge order',
  templateName: "minimum-cost-to-merge-sorted-lists",
  title: "Minimum Cost to Merge Sorted Lists",
  similarProblems: [
    { number: 1000, title: 'Minimum Cost to Merge Stones', relation: 'similar_to', pattern: 'dynamic program over groups to be merged' },
    { number: 1167, title: 'Minimum Cost to Connect Sticks', relation: 'similar_to', pattern: 'merge cost by combining the cheapest first' },
    { number: 23, title: 'Merge k Sorted Lists', relation: 'similar_to', pattern: 'merge several sorted lists' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Heap version', text: 'If the cost is just list sizes, a heap of smallest pairs is enough.' },
    { name: 'Few lists', text: 'Subset DP is only practical when the number of lists is small.' },
  ],
  patterns: [
    { name: 'Split a subset', text: 'Cost of a subset is the best split into two smaller subsets plus the cost of merging those two.' },
    { name: 'Edge case', text: 'A single list needs no merge, so its cost is zero.' },
  ],
};
