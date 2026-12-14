// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import deque\n\ndef find_max_value_of_equation(points, k):\n    best = float('-inf')\n    dq = deque()\n    for j, (xj, yj) in enumerate(points):\n        while dq and xj - points[dq[0]][0] > k:\n            dq.popleft()\n        if dq:\n            i = dq[0]\n            best = max(best, points[i][1] - points[i][0] + yj + xj)\n        while dq and points[dq[-1]][1] - points[dq[-1]][0] <= yj - xj:\n            dq.pop()\n        dq.append(j)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy",
  templateName: "max-value-of-equation",
  title: "Max Value of Equation",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "For each point, the best partner to its left maximises y minus x there, which a monotonic deque keeps at the front." }],
};
