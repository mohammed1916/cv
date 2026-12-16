// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template for the chain-following set pattern.

const CODE = `def longest_square_streak(nums):
    seen = set(nums)
    best = -1
    for x in seen:
        length = 1
        cur = x
        while cur * cur in seen:
            cur = cur * cur
            length += 1
        if length >= 2:
            best = max(best, length)
    return best
`;

const SIMILAR = [
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'hash set lookups to extend a chain from its start' },
  { number: 1346, title: 'Check If N and Its Double Exist', relation: 'similar_to', pattern: 'set membership for a value-derived partner' },
];

export const template = {
  category: "Hashing",
  pattern: "Follow a rule through a set",
  templateName: "set-chain-follow",
  title: "Longest chain under a rule",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
  {
    "name": "Rule",
    "text": "Change the step from squaring to adding a fixed value."
  },
  {
    "name": "Start",
    "text": "Start only at values with no predecessor to avoid repeating work."
  },
  {
    "name": "Answer",
    "text": "Return the chain itself rather than its length."
  }
],
  patterns: [
    { name: 'Start every value', text: 'Try each value and follow the rule while the next value is in the set.' },
    { name: 'Minimum length', text: 'A chain of length one does not count, so return -1 unless a chain reaches two.' },
  ],
};
