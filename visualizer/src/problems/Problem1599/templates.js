// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Simulate rotations, track best profit.
const CODE = "def max_profit_rotations(customers, boardingCost, runningCost):\n    waiting = 0\n    nxt = 0\n    profit = 0\n    best = 0\n    best_rotation = -1\n    rotation = 0\n    while nxt < len(customers) or waiting > 0:\n        rotation += 1\n        if nxt < len(customers):\n            waiting += customers[nxt]\n            nxt += 1\n        board = min(4, waiting)\n        waiting -= board\n        profit += board * boardingCost - runningCost\n        if profit > best:\n            best = profit\n            best_rotation = rotation\n    return best_rotation\n";

export const template = {
  category: 'Simulation',
  pattern: 'Simulate rotations, track best profit',
  templateName: 'maximum-profit-of-operating-a-centennial-wheel',
  title: 'Maximum Profit of Operating a Centennial Wheel',
  similarProblems: [
    { number: 53, title: 'Maximum Subarray', relation: 'general_pattern', pattern: 'keep a running value and remember where the best one occurred' },
    { number: 134, title: 'Gas Station', relation: 'general_pattern', pattern: 'running total across rounds, with an index of the best point' },
    { number: 1094, title: 'Car Pooling', relation: 'general_pattern', pattern: 'simulate a capacity limit along a timeline' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'Replace the four seats with another cap in the boarding step.' },
    { name: 'Earliest tie', text: 'Update the best only on strictly greater profit, so the earliest rotation wins.' },
    { name: 'Never profitable', text: 'Return -1 if profit never goes positive.' },
  ],
  patterns: [
    { name: 'Queue grows', text: 'Each rotation adds new arrivals to the waiting people.' },
    { name: 'Board up to capacity', text: 'Board the smaller of waiting and four, and charge the running cost.' },
    { name: 'Run until empty', text: 'Continue after all arrivals until the queue is empty.' },
  ],
};
