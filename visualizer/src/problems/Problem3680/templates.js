// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def generate_schedule(n):\n    matches = [(h, a) for h in range(n) for a in range(n) if h != a]\n    used = [False] * len(matches)\n    plan = []\n    def dfs():\n        if len(plan) == len(matches):\n            return True\n        prev = plan[-1] if plan else None\n        for m, (h, a) in enumerate(matches):\n            if used[m]:\n                continue\n            if prev and len({prev[0], prev[1]} & {h, a}) > 0:\n                continue\n            used[m] = True\n            plan.append((h, a))\n            if dfs():\n                return True\n            plan.pop()\n            used[m] = False\n        return False\n    return plan if dfs() else []\n";

export const template = {
  category: "Backtracking",
  pattern: "Backtracking + Graph",
  templateName: "generate-schedule",
  title: "Generate Schedule",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "For n teams, build a daily schedule with one match per day in which every ordered home and away pairing occurs exactly once and no team plays on two consecutive days. Return an empty array when no such schedule exists." }],
};
