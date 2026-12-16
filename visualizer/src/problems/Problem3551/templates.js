// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a cycle count: sort to find each element's target place, then count the swaps in each cycle.

const SIMILAR = [
  { number: 882, title: 'Reachable Nodes In Subdivided Graph', relation: 'similar_to', pattern: 'a count over cycles of a mapping' },
  { number: 1722, title: 'Minimize Hamming Distance After Swap Operations', relation: 'similar_to', pattern: 'count swaps needed to match a target arrangement' },
];

const CODE = `def digit_sum(x):
    return sum(int(c) for c in str(x))

def min_swaps_by_digit_sum(nums):
    order = sorted(range(len(nums)), key=lambda i: (digit_sum(nums[i]), nums[i]))
    # order[k] is the index that should end up at position k
    seen = [False] * len(nums)
    swaps = 0
    for start in range(len(nums)):
        if seen[start] or order[start] == start:
            seen[start] = True
            continue
        length = 0
        cur = start
        while not seen[cur]:
            seen[cur] = True
            cur = order[cur]
            length += 1
        swaps += length - 1
    return swaps
`;

export const template = {
  category: 'Sorting',
  pattern: 'Cycle count of a target order',
  templateName: 'cycle-count-swaps',
  title: 'Fewest swaps to sort by digit sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sort key', text: 'Change the key function when the order is different.' },
    { name: 'Tie break', text: 'Change the secondary key when equal digit sums need another order.' },
    { name: 'Swap cost', text: 'Change the count when a swap costs something other than one.' },
  ],
  patterns: [
    { name: 'Target place', text: 'Sorting gives each element a target position.' },
    { name: 'Cycles', text: 'A cycle of length L needs L minus one swaps.' },
  ],
};
