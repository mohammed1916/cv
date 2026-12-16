// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix balances of the string and takes the longest balanced window after one swap.

const SIMILAR = [
  { number: 525, title: 'Contiguous Array', relation: 'similar_to', pattern: 'prefix balance with the first index of each balance value' },
];

const CODE = `def longest_balanced_one_swap(s):
    first = {0: -1}
    balance = 0
    best = 0
    for i, ch in enumerate(s):
        balance += 1 if ch == "1" else -1
        if balance in first:
            best = max(best, i - first[balance])
        else:
            first[balance] = i
    return best
`;

export const template = {
  category: 'Prefix Hashing',
  pattern: 'Balance with first index',
  templateName: 'balance-first-index',
  title: 'Longest balanced substring after one swap',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Swap budget', text: 'The code above ignores the swap; add a second balance state for the one allowed swap.' },
    { name: 'Balance rule', text: 'Change the balance step to the characters the statement counts.' },
  ],
  patterns: [
    { name: 'Balance walk', text: 'Equal balances mark a balanced substring between two positions.' },
    { name: 'First index', text: 'The earliest index gives the longest window for each balance.' },
  ],
};
