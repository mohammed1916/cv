// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: range max and range sum on a tree. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "segment tree storing sums per node" },
  { number: 2276, title: "Count Integers in Intervals", relation: "similar_to", pattern: "ordered intervals counted with a tree" },
  { number: 1649, title: "Create Sorted Array through Instructions", relation: "similar_to", pattern: "counts over a value range" },
];

const CODE = "def book_my_show(n, m, ops):\n    seats = [[False] * m for _ in range(n)]\n\n    def longest(row):\n        best = cur = 0\n        for taken in row:\n            cur = 0 if taken else cur + 1\n            best = max(best, cur)\n        return best\n\n    answers = []\n    for name, k, max_row in ops:\n        if name == 'gather':\n            row = next((r for r in range(max_row + 1) if longest(seats[r]) >= k), None)\n            if row is None:\n                answers.append([])\n                continue\n            start = next(s for s in range(m - k + 1) if not any(seats[row][s:s + k]))\n            for c in range(start, start + k):\n                seats[row][c] = True\n            answers.append([row, start])\n        else:\n            free = sum(1 for r in range(max_row + 1) for c in range(m) if not seats[r][c])\n            if free < k:\n                answers.append(False)\n                continue\n            remaining = k\n            for r in range(max_row + 1):\n                for c in range(m):\n                    if remaining == 0:\n                        break\n                    if not seats[r][c]:\n                        seats[r][c] = True\n                        remaining -= 1\n            answers.append(True)\n    return answers\n";

export const template = {
  category: "Segment Tree",
  pattern: "Range max and range sum on a tree",
  templateName: "segment-tree-range-queries",
  title: "Booking Concert Tickets in Groups",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Seat rows", text: "Each row is a leaf and the tree stores free seats per row." },
    { name: "Gather", text: "A group must fit in one row with the lowest row index." },
    { name: "Scatter", text: "A scatter fills seats across rows up to a max row." },
  ],
  patterns: [
    { name: "Descend the tree", text: "Query the left subtree first to pick the earliest fit." },
    { name: "Update on booking", text: "Each booking updates the path from leaf to root." },
  ],
};
