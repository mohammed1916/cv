// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def min_swaps(level):
    order = sorted(range(len(level)), key=lambda i: level[i])
    seen = [False] * len(level)
    swaps = 0
    for i in range(len(level)):
        if seen[i] or order[i] == i:
            continue
        size, j = 0, i
        while not seen[j]:
            seen[j] = True
            j = order[j]
            size += 1
        swaps += size - 1
    return swaps
`;

export const template = {
  category: "Tree",
  pattern: "Cycle count for sorting by swaps",
  templateName: "level-sort-cycle-count",
  title: "Minimum operations to sort a binary tree by level",
  similarProblems: [
    { number: 2459, title: "Sort Array by Moving Items to Empty Space", relation: "similar_to", pattern: "cycle counting" },
    { number: 765, title: "Couples Holding Hands", relation: "similar_to", pattern: "swaps from cycles" },
    { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "group nodes by depth" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Duplicates", text: "Values are distinct here." },
    { name: "Per level", text: "Sort each level separately." },
  ],
  patterns: [
    { name: "Level by level", text: "Collect values in each level." },
    { name: "Cycle count", text: "Each cycle of length k costs k minus 1 swaps." },
  ],
};
