// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an ordered replay: apply each update in turn, then answer each query on the current array.

const SIMILAR = [
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'apply point updates in order and answer range queries' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'answer XOR of a range' },
];

const CODE = `def apply_and_query(nums, ops):
    arr = list(nums)
    answers = []
    for op in ops:
        if op[0] == "reverse":
            _, lo, hi = op
            arr[lo:hi + 1] = arr[lo:hi + 1][::-1]
        elif op[0] == "assign":
            _, idx, val = op
            arr[idx] = val
        else:
            _, lo, hi = op
            acc = 0
            for x in arr[lo:hi + 1]:
                acc ^= x
            answers.append(acc)
    return answers
`;

export const template = {
  category: 'Simulation',
  pattern: 'Ordered updates and queries',
  templateName: 'ordered-update-query',
  title: 'Apply updates in order and answer XOR queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation set', text: 'Add or remove an operation type to match the input.' },
    { name: 'Query', text: 'Change the fold from XOR to sum or max when the query differs.' },
    { name: 'Speed', text: 'Use a segment tree when the array and query counts are large.' },
  ],
  patterns: [
    { name: 'Replay in order', text: 'Each change is applied before the queries that follow it.' },
    { name: 'Fold on demand', text: 'A range query folds the current values at the time it is asked.' },
  ],
};
