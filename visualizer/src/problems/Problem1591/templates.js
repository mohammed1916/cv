const SIMILAR = [
  { number: 664, title: "Strange Printer", relation: "similar_to", pattern: "paint order from bounds" },
  { number: 210, title: "Course Schedule II", relation: "similar_to", pattern: "topological order with in-degree counts" },
  { number: 207, title: "Course Schedule", relation: "similar_to", pattern: "detect a cycle with in-degree removal" },
];

const CODE = "def is_printable(grid):\n    box = {}\n    for r, row in enumerate(grid):\n        for c, v in enumerate(row):\n            r1, r2, c1, c2 = box.get(v, (r, r, c, c))\n            box[v] = (min(r1, r), max(r2, r), min(c1, c), max(c2, c))\n    edges = {v: set() for v in box}\n    indeg = {v: 0 for v in box}\n    for v, (r1, r2, c1, c2) in box.items():\n        for r in range(r1, r2 + 1):\n            for c in range(c1, c2 + 1):\n                u = grid[r][c]\n                if u != v and u not in edges[v]:\n                    edges[v].add(u)\n                    indeg[u] += 1\n    ready = [v for v in box if indeg[v] == 0]\n    removed = 0\n    while ready:\n        v = ready.pop()\n        removed += 1\n        for u in edges[v]:\n            indeg[u] -= 1\n            if indeg[u] == 0:\n                ready.append(u)\n    return removed == len(box)\n";

export const template = {
  category: "Graph",
  pattern: "Must-precede graph and topological check",
  templateName: "bounding-box-precedence",
  title: "Strange printer order check",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bounding box", text: "Each colour is reduced to the rectangle that covers all its cells." },
    { name: "Conflict edge", text: "A colour inside another colour rectangle creates an ordering rule." },
    { name: "Cycle check", text: "A cycle means no valid painting order exists." },
  ],
  patterns: [
    { name: "Rectangle summary", text: "Replace many cells by one box per value." },
    { name: "Topological removal", text: "Remove colours with no unmet predecessors." },
    { name: "Cycle means failure", text: "Leftover nodes after removal reveal impossibility." },
  ],
};
