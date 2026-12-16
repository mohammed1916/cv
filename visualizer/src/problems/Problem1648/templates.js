// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds a threshold value by binary search, then sells the balls above that threshold.

const SIMILAR = [
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on the answer with a feasibility check' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on a capacity limit' },
];

const CODE = `def max_profit(inventory, orders):
    MOD = 10**9 + 7
    balls = sorted(inventory, reverse=True)

    def sold_at_least(threshold):
        # number of balls whose value is above the threshold
        return sum(max(0, v - threshold) for v in balls)

    lo, hi = 0, max(balls)
    while lo < hi:
        mid = (lo + hi) // 2
        if sold_at_least(mid) <= orders:
            hi = mid
        else:
            lo = mid + 1
    threshold = lo
    total = 0
    remaining = orders
    for v in balls:
        if v > threshold:
            take = min(v - threshold, remaining)
            total = (total + take * (v + v - take + 1) // 2) % MOD
            remaining -= take
    total = (total + remaining * threshold) % MOD
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Binary search on a threshold',
  templateName: 'threshold-binary-search',
  title: 'Sell the most valuable balls before they lose value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value rule', text: 'Change the arithmetic series formula when the loss rule differs.' },
    { name: 'Modulus', text: 'Apply the modulus after each product so numbers stay small.' },
    { name: 'Tie cases', text: 'Take the leftover items at the threshold value once the above-threshold items are gone.' },
  ],
  patterns: [
    { name: 'Greedy by value', text: 'Always sell the highest current value next.' },
    { name: 'Threshold search', text: 'Find the lowest value that still leaves the remaining orders feasible.' },
    { name: 'Arithmetic sums', text: 'Sales from one pile form a descending sequence, so a closed sum works.' },
  ],
};
