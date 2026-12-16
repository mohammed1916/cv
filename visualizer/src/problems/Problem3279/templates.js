// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2582, title: "Pass the Pillow", relation: "similar_to", pattern: "position bounces back and forth" },
  { number: 3178, title: "Find the Child Who Has the Ball After K Seconds", relation: "similar_to", pattern: "bouncing at both ends" },
];

const CODE = "def max_total_area(height, positions, directions):\n    period = 2 * height\n    best = 0\n    for t in range(period):\n        total = 0\n        for x, d in zip(positions, directions):\n            u = x if d == \"up\" else period - x\n            u = (u + t) % period\n            total += u if u <= height else period - u\n        best = max(best, total)\n    return best\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    data = json.loads(sys.stdin.read())\n    print(max_total_area(data[\"height\"], data[\"positions\"], data[\"directions\"]))\n";

export const template = {
  category: "Array",
  pattern: "Array + Simulation",
  templateName: "maximum-total-area-occupied-by-pistons",
  title: "Maximum Total Area Occupied by Pistons",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Period", text: "Positions repeat after 2 times the height, so only that many moments need checking." },
    { name: "Overlapping pistons", text: "Combine areas of pistons that share a column or overlap." },
    { name: "Direction", text: "Start with a different direction for each piston." },
  ],
  patterns: [
    { name: "Bounce", text: "A piston moves one step and reverses at the top or bottom." },
    { name: "Time loop", text: "Try every moment in one period and keep the largest total." },
  ],
};
