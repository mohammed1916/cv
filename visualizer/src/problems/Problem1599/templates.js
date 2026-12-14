// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_profit_rotations(customers, boardingCost, runningCost):\n    waiting = 0\n    nxt = 0\n    profit = 0\n    best = 0\n    best_rotation = -1\n    rotation = 0\n    while nxt < len(customers) or waiting > 0:\n        rotation += 1\n        if nxt < len(customers):\n            waiting += customers[nxt]\n            nxt += 1\n        board = min(4, waiting)\n        waiting -= board\n        profit += board * boardingCost - runningCost\n        if profit > best:\n            best = profit\n            best_rotation = rotation\n    return best_rotation\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy",
  templateName: "maximum-profit-of-operating-a-centennial-wheel",
  title: "Maximum Profit of Operating a Centennial Wheel",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Compute profit after each rotation from the waiting queue and keep the earliest rotation with the highest profit." }],
};
