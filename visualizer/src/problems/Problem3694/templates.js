// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: reachable points after removal. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: "similar_to", pattern: "reachability over a grid" },
  { number: 547, title: "Number of Provinces", relation: "similar_to", pattern: "components" },
];

const CODE = "def distinct_endpoints(s, k):\n    moves = {'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}\n    prefix = [(0, 0)]\n    for move in s:\n        dx, dy = moves[move]\n        x, y = prefix[-1]\n        prefix.append((x + dx, y + dy))\n    end_x, end_y = prefix[-1]\n    endpoints = set()\n    for i in range(len(s) - k + 1):\n        cut_x, cut_y = prefix[i + k]\n        start_x, start_y = prefix[i]\n        endpoints.add((start_x + end_x - cut_x, start_y + end_y - cut_y))\n    return len(endpoints)\n";

export const template = {
  category: "Graph",
  pattern: "Reachable points after removal",
  templateName: "reachable-points-removal",
  title: "Distinct Points Reachable After Substring Removal",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Substring", text: "A substring is removed from the string." },
    { name: "Points", text: "Points reachable are the remaining positions." },
    { name: "Distinct", text: "Count distinct reachable points." },
  ],
  patterns: [
    { name: "Search states", text: "Explore reachable states with a queue." },
    { name: "Set of points", text: "Keep distinct points in a set." },
  ],
};
