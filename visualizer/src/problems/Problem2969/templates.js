// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the suffix table with a monotonic window: the best recent value is kept in a deque so each step is quick.

const SIMILAR = [
  { number: 2944, title: 'Minimum Number of Coins for Fruits', relation: 'variation_of', pattern: 'suffix table with the same offer rule, but a longer input' },
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'monotonic deque that keeps the best candidate in a sliding window' },
];

const CODE = `from collections import deque

def min_coins_for_fruits(prices):
    n = len(prices)
    cost = [0] * (n + 2)
    window = deque([n + 1])                # indices ordered by their suffix cost
    for i in range(n, 0, -1):
        if i + 1 <= n:
            while window and cost[window[0]] >= cost[i + 1]:
                window.popleft()           # a worse candidate never wins again
            window.appendleft(i + 1)
        while window and window[-1] > 2 * i + 1:
            window.pop()                   # drop candidates beyond the offer window
        cost[i] = prices[i - 1] + cost[window[-1]]
    return cost[1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Suffix table with a monotonic deque',
  templateName: 'suffix-deque-window-min',
  title: 'Fewest coins with offers on a long list',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change the drop rule for the deque to match the offer length.' },
    { name: 'Maximum', text: 'Flip the comparisons to keep the largest value in the window instead.' },
    { name: 'Small input', text: 'For the short version, the plain window scan of the previous problem is enough.' },
  ],
  patterns: [
    { name: 'Deque keeps candidates', text: 'Only candidates that could still win stay in the deque, in order.' },
    { name: 'Drop the worse', text: 'A candidate with a higher cost than a newer one can never be the best again.' },
    { name: 'Front is the answer', text: 'The front of the deque always holds the minimum in the window.' },
  ],
};
