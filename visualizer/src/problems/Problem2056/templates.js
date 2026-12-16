// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: assign moves then check collisions. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 51, title: "N-Queens", relation: "similar_to", pattern: "place pieces one at a time and check conflicts" },
  { number: 52, title: "N-Queens II", relation: "variation_of", pattern: "count valid placements by backtracking" },
  { number: 489, title: "Robot Room Cleaner", relation: "similar_to", pattern: "explore a grid with backtracking" },
];

const CODE = "def count_move_combinations(pieces, positions):\n    def destinations(kind, r, c):\n        result = [(r, c)]\n        directions = []\n        if kind in ('rook', 'queen'):\n            directions += [(1, 0), (-1, 0), (0, 1), (0, -1)]\n        if kind in ('bishop', 'queen'):\n            directions += [(1, 1), (1, -1), (-1, 1), (-1, -1)]\n        for dr, dc in directions:\n            k = 1\n            while 1 <= r + dr * k <= 8 and 1 <= c + dc * k <= 8:\n                result.append((r + dr * k, c + dc * k))\n                k += 1\n        return result\n\n    def sign(x):\n        return (x > 0) - (x < 0)\n\n    def distance(start, dest):\n        return max(abs(dest[0] - start[0]), abs(dest[1] - start[1]))\n\n    def position_at(start, dest, t):\n        k = min(t, distance(start, dest))\n        return (start[0] + sign(dest[0] - start[0]) * k, start[1] + sign(dest[1] - start[1]) * k)\n\n    def clash(a, b):\n        horizon = max(distance(a[0], a[1]), distance(b[0], b[1]))\n        for t in range(horizon + 1):\n            if position_at(a[0], a[1], t) == position_at(b[0], b[1], t):\n                return True\n        return False\n\n    options = [destinations(kind, r, c) for kind, (r, c) in zip(pieces, positions)]\n    starts = [(r, c) for r, c in positions]\n    chosen = []\n    count = 0\n\n    def search(i):\n        nonlocal count\n        if i == len(pieces):\n            count += 1\n            return\n        for dest in options[i]:\n            candidate = (starts[i], dest)\n            if any(clash(other, candidate) for other in chosen):\n                continue\n            chosen.append(candidate)\n            search(i + 1)\n            chosen.pop()\n\n    search(0)\n    return count\n";

export const template = {
  category: "Backtracking",
  pattern: "Assign moves then check collisions",
  templateName: "assign-moves-collisions",
  title: "Number of Valid Move Combinations On Chessboard",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Piece kinds", text: "Rooks, bishops and queens move along different directions." },
    { name: "Stay put", text: "A piece may choose to stay on its square." },
    { name: "Collision", text: "Two pieces on one square at one time invalidate the choice." },
  ],
  patterns: [
    { name: "Destination per piece", text: "Choose one destination for each piece." },
    { name: "Time stepping", text: "Check every pair at each second, not just the end." },
    { name: "Count valid combos", text: "Count complete assignments that never collide." },
  ],
};
