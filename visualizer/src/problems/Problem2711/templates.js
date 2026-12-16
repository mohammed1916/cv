// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: diagonal distinct counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1329, title: "Sort the Matrix Diagonally", relation: "similar_to", pattern: "cells on one diagonal share the same row-minus-column offset" },
  { number: 498, title: "Diagonal Traverse", relation: "similar_to", pattern: "walk along diagonals of a matrix in order" },
];

const CODE = "def diagonal_difference(grid):\n    rows, cols = len(grid), len(grid[0])\n    answer = [[0] * cols for _ in range(rows)]\n    for i in range(rows):\n        for j in range(cols):\n            above = set()\n            r, c = i - 1, j - 1\n            while r >= 0 and c >= 0:\n                above.add(grid[r][c])\n                r -= 1\n                c -= 1\n            below = set()\n            r, c = i + 1, j + 1\n            while r < rows and c < cols:\n                below.add(grid[r][c])\n                r += 1\n                c += 1\n            answer[i][j] = abs(len(above) - len(below))\n    return answer\n";

export const template = {
  category: "Matrix",
  pattern: "Diagonal distinct counts",
  templateName: "diagonal-distinct-counts",
  title: "Difference of Number of Distinct Values on Diagonals",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Diagonal", text: "Cells on a diagonal share the same offset." },
    { name: "Distinct count", text: "Count distinct values above and below the diagonal." },
    { name: "Difference", text: "The answer is the absolute difference of the two counts." },
  ],
  patterns: [
    { name: "Walk each diagonal", text: "Visit the cells of one diagonal in order." },
    { name: "Set per side", text: "Use a set for the cells before and after the cell." },
  ],
};
