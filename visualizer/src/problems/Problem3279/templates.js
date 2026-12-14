// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_total_area(height, positions, directions):\n    period = 2 * height\n    best = 0\n    for t in range(period):\n        total = 0\n        for x, d in zip(positions, directions):\n            u = x if d == \"up\" else period - x\n            u = (u + t) % period\n            total += u if u <= height else period - u\n        best = max(best, total)\n    return best\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    data = json.loads(sys.stdin.read())\n    print(max_total_area(data[\"height\"], data[\"positions\"], data[\"directions\"]))\n";

export const template = {
  category: "Array",
  pattern: "Array + Simulation",
  templateName: "maximum-total-area-occupied-by-pistons",
  title: "Maximum Total Area Occupied by Pistons",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each piston bounces on a fixed rail, so the whole system repeats; sample every whole time step in one cycle and keep the largest total." }],
};
