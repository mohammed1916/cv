// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the coin-count rebuild: each prefix count decides whether one new coin is needed.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'build amounts one by one, where each amount depends on earlier amounts' },
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'count ways over coins, with the same coin-by-coin table' },
];

const CODE = `def coins_from_prefix_ways(num_ways):
    ways = [1] + [0] * len(num_ways)     # ways[i]: ways to pay amount i so far
    coins = []
    for i in range(1, len(num_ways) + 1):
        need = num_ways[i - 1] - ways[i]  # coins of value i still missing
        if need < 0 or need > 1:
            return []                     # no coin set matches the counts
        if need == 1:
            coins.append(i)
            for a in range(i, len(num_ways) + 1):
                ways[a] += ways[a - i]    # add the new coin to every amount
    return coins
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Rebuild the input from a counting table',
  templateName: 'prefix-count-reconstruction',
  title: 'Inverse coin change',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count versus existence', text: 'Keep a boolean table instead of a count when only feasibility matters.' },
    { name: 'Coin limits', text: 'Bound the number of uses of each coin by changing the inner loop to a bounded update.' },
  ],
  patterns: [
    { name: 'Forward table', text: 'Each amount is final once every smaller coin has been added, so it can be checked in order.' },
    { name: 'Single decision', text: 'Each position makes one decision: a coin is needed exactly when the counts differ by one.' },
  ],
};
