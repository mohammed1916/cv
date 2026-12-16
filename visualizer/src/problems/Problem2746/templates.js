// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track the shortest result for each pair of first and last letters as each word is joined on either side.

const SIMILAR = [
  { number: 1000, title: 'Minimum Cost to Merge Stones', relation: 'similar_to', pattern: 'best result over joins' },
  { number: 1928, title: 'Minimum Cost to Reach Destination in Time', relation: 'similar_to', pattern: 'best state per position' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'table of best lengths per state' },
];

const CODE = `best = {(words[0][0], words[0][-1]): len(words[0])}
for word in words[1:]:
    nxt = {}
    for (first, last), size in best.items():
        # append on the right: one letter is lost when last meets the word's first letter
        key = (first, word[-1])
        cost = size + len(word) - (last == word[0])
        nxt[key] = min(nxt.get(key, cost), cost)
        # prepend on the left: one letter is lost when the word's last meets first
        key = (word[0], last)
        cost = size + len(word) - (word[-1] == first)
        nxt[key] = min(nxt.get(key, cost), cost)
    best = nxt
return min(best.values())
`;

export const template = {
  category: 'String',
  pattern: 'Best result per first and last letter',
  templateName: 'first-last-dp',
  title: 'Decremental String Concatenation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word count', text: 'Each word extends the best states.' },
    { name: 'Ties', text: 'Equal lengths may keep either result.' },
    { name: 'Letters', text: 'Only the first and last letter matter for the next step.' },
  ],
  patterns: [
    { name: 'State per ends', text: 'Track the best result for each first and last letter.' },
    { name: 'Two options', text: 'Each word joins on either side.' },
    { name: 'Overlap drop', text: 'A shared letter at the join removes one copy.' },
  ],
};
