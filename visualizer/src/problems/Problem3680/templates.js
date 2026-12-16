// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def generate_schedule(n):\n    matches = [(h, a) for h in range(n) for a in range(n) if h != a]\n    used = [False] * len(matches)\n    plan = []\n    def dfs():\n        if len(plan) == len(matches):\n            return True\n        prev = plan[-1] if plan else None\n        for m, (h, a) in enumerate(matches):\n            if used[m]:\n                continue\n            if prev and len({prev[0], prev[1]} & {h, a}) > 0:\n                continue\n            used[m] = True\n            plan.append((h, a))\n            if dfs():\n                return True\n            plan.pop()\n            used[m] = False\n        return False\n    return plan if dfs() else []\n";

export const template = {
  category: 'Backtracking',
  pattern: 'Backtrack with a no-repeat-day rule',
  templateName: "generate-schedule",
  title: "Generate Schedule",
  similarProblems: [
    { number: 332, title: 'Reconstruct Itinerary', relation: 'similar_to', pattern: 'use every item exactly once while building a path' },
    { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'backtrack until every cell is used' },
    { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'try each unused option at each position' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Rest gap', text: 'If a team needs more than one rest day, compare against the last several days instead of the last one.' },
    { name: 'Count only', text: 'Replace the stored schedule with a counter when only the number of schedules is wanted.' },
  ],
  patterns: [
    { name: 'Place one match per day', text: 'Choose an unused fixture that shares no team with the previous day and undo it on a dead end.' },
    { name: 'Edge case', text: 'Small n has no valid schedule, so return an empty result.' },
  ],
};
