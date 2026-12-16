// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def spiral_matrix(m, n, head):\n    matrix = [[-1] * n for _ in range(m)]\n    top, bottom, left, right = 0, m - 1, 0, n - 1\n    k = 0\n    while top <= bottom and left <= right:\n        cells = [(top, c) for c in range(left, right + 1)]\n        cells += [(r, right) for r in range(top + 1, bottom + 1)]\n        if top < bottom:\n            cells += [(bottom, c) for c in range(right - 1, left - 1, -1)]\n        if left < right:\n            cells += [(r, left) for r in range(bottom - 1, top, -1)]\n        for r, c in cells:\n            matrix[r][c] = head[k] if k < len(head) else -1\n            k += 1\n        top += 1\n        bottom -= 1\n        left += 1\n        right -= 1\n    return matrix\n";

export const template = {
  category: "Matrix",
  pattern: "Spiral walk with a linked list",
  templateName: "spiral-walk-list",
  title: "Spiral Matrix IV",
  similarProblems: [
    { number: 54, title: "Spiral Matrix", relation: "similar_to", pattern: "shrink four boundaries as you walk the ring" },
    { number: 59, title: "Spiral Matrix II", relation: "similar_to", pattern: "write values in spiral order into a grid" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Counter-clockwise", text: "Reverse the turn order of directions to walk the other way." },
    { name: "List runs out", text: "Stop writing when the list ends and leave the remaining cells at the fill value." },
  ],
  patterns: [
    { name: "Four directions", text: "Walk right, down, left, up, and turn when the next cell is out of range or already written." },
    { name: "Fill value", text: "Start every cell at minus one so unfilled cells need no later pass." },
  ],
};
