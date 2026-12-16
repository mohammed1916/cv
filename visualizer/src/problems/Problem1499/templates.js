// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Monotonic deque of y - x.
const CODE = "from collections import deque\n\ndef find_max_value_of_equation(points, k):\n    best = float('-inf')\n    dq = deque()\n    for j, (xj, yj) in enumerate(points):\n        while dq and xj - points[dq[0]][0] > k:\n            dq.popleft()\n        if dq:\n            i = dq[0]\n            best = max(best, points[i][1] - points[i][0] + yj + xj)\n        while dq and points[dq[-1]][1] - points[dq[-1]][0] <= yj - xj:\n            dq.pop()\n        dq.append(j)\n    return best\n";

export const template = {
  category: 'Sliding Window',
  pattern: 'Monotonic deque of y - x',
  templateName: 'max-value-of-equation',
  title: 'Max Value of Equation',
  similarProblems: [
    { number: 239, title: 'Sliding Window Maximum', relation: 'variation_of', pattern: 'monotonic deque keeping a window maximum at the front' },
    { number: 862, title: 'Shortest Subarray with Sum at Least K', relation: 'general_pattern', pattern: 'deque of candidate starts, popped from both ends' },
    { number: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', relation: 'general_pattern', pattern: 'deques holding window extremes' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different distance limit', text: 'Change the test that pops stale points from the front.' },
    { name: 'Minimise instead', text: 'Flip the comparison on the back and keep the smallest y - x at the front.' },
    { name: 'Unsorted points', text: 'Sort by x first; the deque idea needs points in increasing x.' },
  ],
  patterns: [
    { name: 'Rewrite the formula', text: 'y_i + y_j + |x_i - x_j| becomes (y_i - x_i) + (y_j + x_j) when x is sorted.' },
    { name: 'Pop stale from the front', text: 'Remove points whose x is farther than k from the current x.' },
    { name: 'Pop weaker from the back', text: 'A new point with a larger y - x makes older smaller ones useless.' },
  ],
};
