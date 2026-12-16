// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1091, title: "Shortest Path in Binary Matrix", relation: "similar_to", pattern: "a breadth-first search over grid moves" },
  { number: 752, title: "Open the Lock", relation: "general_pattern", pattern: "breadth-first search over states" },
];

const CODE = "def min_moves(grid, target):\n    queue = deque([(start(grid), 0)])\n    seen = {start(grid)}\n    while queue:\n        cell, d = queue.popleft()\n        if cell == target:\n            return d\n        for nxt in moves(cell, grid):\n            if nxt not in seen:\n                seen.add(nxt)\n                queue.append((nxt, d + 1))\n    return -1\n";

export const template = {
  category: "BFS",
  pattern: "Shortest moves on a grid with jumps",
  templateName: "bfs-grid-moves",
  title: "Minimum Moves to Reach Target in Grid",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Moves", text: "Each step goes to a legal neighbour." },
    { name: "Shortest", text: "Breadth-first search finds the fewest moves." },
    { name: "Target", text: "The search stops at the target." },
  ],
  patterns: [
    { name: "Breadth first", text: "Process moves level by level." },
    { name: "Seen set", text: "Each cell is visited once." },
    { name: "Stop early", text: "Return at the first target." },
  ],
};
