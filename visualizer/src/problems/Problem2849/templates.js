// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "general_pattern", pattern: "count routes across a grid" },
  { number: 1091, title: "Shortest Path in Binary Matrix", relation: "similar_to", pattern: "a breadth-first search on a grid" },
];

const CODE = "def can_reach(sx, sy, fx, fy, t):\n    dx = abs(sx - fx)\n    dy = abs(sy - fy)\n    if dx == 0 and dy == 0:\n        return t != 1          # must move away and back\n    return max(dx, dy) <= t\n";

export const template = {
  category: "BFS",
  pattern: "Reachability at an exact time",
  templateName: "reach-exact-time",
  title: "Determine if a Cell Is Reachable at a Given Time",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance", text: "Moving needs at least the bigger of the two gaps." },
    { name: "Same cell", text: "A start equal to the goal needs a return trip, so time one fails." },
    { name: "Exact time", text: "Extra time is allowed only through a back-and-forth." },
  ],
  patterns: [
    { name: "Chebyshev distance", text: "Diagonal steps make the bigger gap the limit." },
    { name: "Edge case", text: "Equal start and goal is handled separately." },
    { name: "Closed form", text: "No search is needed." },
  ],
};
