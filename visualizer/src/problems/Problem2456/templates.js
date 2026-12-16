// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Add views per creator, keep each creator’s best video, then report creators with the highest total.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'hash map keyed by a value' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'hash map counts, then pick the top' },
  { number: 1296, title: 'Divide Array in Sets of K Consecutive Numbers', relation: 'similar_to', pattern: 'hash counts per key' },
];

const CODE = `total = defaultdict(int)
best = {}                                  # creator -> (views, id) of the best video
for creator, vid, views in zip(creators, ids, view_counts):
    total[creator] += views
    if creator not in best or (-views, vid) < (-best[creator][0], best[creator][1]):
        best[creator] = (views, vid)
top = max(total.values())
return [[c, best[c][1]] for c in total if total[c] == top]
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Sum views, track best video per creator',
  templateName: 'creator-totals-best',
  title: 'Most Popular Video Creator',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Break ties by the video id as the rule says.' },
    { name: 'Single video', text: 'A creator with one video is its own best.' },
    { name: 'Name check', text: 'Creator names are short lowercase strings.' },
  ],
  patterns: [
    { name: 'Sum then max', text: 'Totals decide the creators; the best video decides the id.' },
    { name: 'Tuple comparison', text: 'Compare views first and the id second to pick the best video.' },
    { name: 'Two maps', text: 'One map for totals, one for the best video.' },
  ],
};
