// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1971, title: "Find if Path Exists in Graph", relation: "similar_to", pattern: "connectivity through linked nodes" },
  { number: 547, title: "Number of Provinces", relation: "similar_to", pattern: "union of circles that touch" },
];

const CODE = "def can_reach_corner(x, y, circles):\n    def clamp(v, lo, hi):\n        return max(lo, min(hi, v))\n\n    def inside(cx, cy, r, px, py):\n        return (px - cx) ** 2 + (py - cy) ** 2 <= r * r\n\n    def touches_top_left(cx, cy, r):\n        return (cx ** 2 + (cy - clamp(cy, 0, y)) ** 2 <= r * r\n                or (cy - y) ** 2 + (cx - clamp(cx, 0, x)) ** 2 <= r * r)\n\n    def touches_bottom_right(cx, cy, r):\n        return (cy ** 2 + (cx - clamp(cx, 0, x)) ** 2 <= r * r\n                or (cx - x) ** 2 + (cy - clamp(cy, 0, y)) ** 2 <= r * r)\n\n    for cx, cy, r in circles:\n        if inside(cx, cy, r, 0, 0) or inside(cx, cy, r, x, y):\n            return False\n    seen = [False] * len(circles)\n    stack = []\n    for i, (cx, cy, r) in enumerate(circles):\n        if touches_top_left(cx, cy, r):\n            seen[i] = True\n            stack.append(i)\n    while stack:\n        i = stack.pop()\n        cx, cy, r = circles[i]\n        if touches_bottom_right(cx, cy, r):\n            return False\n        for j, (dx, dy, s) in enumerate(circles):\n            if not seen[j] and (cx - dx) ** 2 + (cy - dy) ** 2 <= (r + s) ** 2:\n                seen[j] = True\n                stack.append(j)\n    return True\n";

export const template = {
  category: "Geometry",
  pattern: "Circle and rectangle check",
  templateName: "circle-rectangle-check",
  title: "Check if the Rectangle Corner Is Reachable",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Boundary rule", text: "Change which sides count as the blocking sides." },
    { name: "Search method", text: "Use union-find or DFS to link overlapping circles." },
    { name: "Corner test", text: "First check that neither corner is inside a circle." },
  ],
  patterns: [
    { name: "Circle chain", text: "A chain of overlapping circles from the top or left to the bottom or right blocks the path." },
    { name: "Clamp distance", text: "The distance to an edge uses the nearest point, found by clamping." },
  ],
};
