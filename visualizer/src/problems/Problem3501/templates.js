// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a brute-force check over blocks of ones between zeros, a teaching model for the trade rule.

const SIMILAR = [
  { number: 1494, title: 'Parallel Courses II', relation: 'similar_to', pattern: 'enumerate groups between separators' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window over runs of ones and zeros' },
];

const CODE = `def best_trade_ones(s):
    # pad with a 1 at each end, then try each block of ones between two zeros
    t = "1" + s + "1"
    best = t.count("1")
    blocks = [(m.start(), m.end()) for m in re.finditer(r"0+", t)]
    for start, end in blocks:
        gained = t.count("1") - (end - start)
        best = max(best, gained + longest_zero_run(t, start, end))
    return best
`;

export const template = {
  category: 'String',
  pattern: 'Runs of ones and zeros',
  templateName: 'run-trade-scan',
  title: 'Best ones count after one block trade',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Trade count', text: 'Allow more trades by tracking how many blocks were changed.' },
    { name: 'Padding', text: 'Change the padding when the substring has a different boundary.' },
    { name: 'Query', text: 'Run the scan over each query substring when several are asked.' },
  ],
  patterns: [
    { name: 'Runs first', text: 'Runs of equal characters are found once, then the trades are compared.' },
    { name: 'Compare totals', text: 'Each trade gives a new total, and the largest total wins.' },
  ],
};
