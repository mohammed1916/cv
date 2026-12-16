// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: path counts on a grid. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "grid paths by dynamic programming" },
  { number: 63, title: "Unique Paths II", relation: "similar_to", pattern: "grid paths with obstacles" },
];

const CODE = "def count_good(l, r, directions):\n    chain = [0]\n    pos = 0\n    for d in directions:\n        pos += 4 if d == 'D' else 1\n        chain.append(pos)\n    is_chain = [i in chain for i in range(16)]\n    def count(X):\n        if X < 0:\n            return 0\n        digits = str(X).zfill(16)\n        dp = {(True, 0): 1}\n        for p in range(16):\n            nxt = {}\n            for (tight, last), c in dp.items():\n                top = int(digits[p]) if tight else 9\n                for d in range(top + 1):\n                    if is_chain[p] and d < last:\n                        continue\n                    key = (tight and d == top, d if is_chain[p] else last)\n                    nxt[key] = nxt.get(key, 0) + c\n            dp = nxt\n        return sum(dp.values())\n    return count(r) - count(l - 1)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Path counts on a grid",
  templateName: "grid-path-counts",
  title: "Count Good Integers on a Grid Path",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Path", text: "Moves go along the grid." },
    { name: "Good integer", text: "An integer is good when its digits satisfy a rule." },
    { name: "Count", text: "Count good integers on a path." },
  ],
  patterns: [
    { name: "Grid DP", text: "Count paths into each cell." },
    { name: "Digit states", text: "Track the digit condition as state." },
  ],
};
