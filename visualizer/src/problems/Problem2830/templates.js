// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval DP over positions: for each end point, keep the best profit from offers that end there.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'best profit ending at each position' },
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'similar_to', pattern: 'weighted intervals with a best-so-far table' },
];

const CODE = `def maximize_the_profit(n, offers):
    offers_by_end = [[] for _ in range(n)]
    for start, end, gold in offers:
        offers_by_end[end].append((start, gold))
    best = [0] * (n + 1)              # best[i]: most gold using houses before index i
    for end in range(n):
        best[end + 1] = best[end]     # skip house end
        for start, gold in offers_by_end[end]:
            best[end + 1] = max(best[end + 1], best[start] + gold)
    return best[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP by end',
  templateName: 'interval-best-by-end',
  title: 'Maximize the profit as the salesman',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Offer rule', text: 'Change how an offer is valued or whether offers can overlap.' },
    { name: 'Houses', text: 'Change the number of houses, which sets the table size.' },
  ],
  patterns: [
    { name: 'Group by end', text: 'Index offers by where they stop so each end is handled once.' },
    { name: 'Skip or take', text: 'Each house is either skipped or closes an offer.' },
  ],
};
