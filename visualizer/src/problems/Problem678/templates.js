// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass range method: track the lowest and highest number of open brackets that could still be unmatched.

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'variation_of', pattern: 'the same bracket matching idea without wildcards, so a single stack gives one answer' },
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'count the unmatched opens and closes while scanning, then report the leftover' },
  { number: 1249, title: 'Minimum Remove to Make Valid Parentheses', relation: 'similar_to', pattern: 'track which brackets stay unmatched so the removals can be made in one pass' },
];

const CODE = `def check_valid_string(s):
    lo = hi = 0
    for c in s:
        if c == '(':
            lo, hi = lo + 1, hi + 1
        elif c == ')':
            lo, hi = lo - 1, hi - 1
        else:
            lo, hi = lo - 1, hi + 1
        if hi < 0:
            return False
        lo = max(lo, 0)
    return lo == 0
`;

export const template = {
  category: 'Greedy',
  pattern: 'Track a range of open-bracket counts',
  templateName: 'open-count-range',
  title: 'Valid parenthesis string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wildcard meaning', text: 'If a wildcard can only be an open or only a close, drop one of the two updates so the range moves in a single direction.' },
    { name: 'Bracket types', text: 'With several bracket kinds, a single count is no longer enough, so use a stack for the typed brackets and keep the range idea only for wildcards.' },
    { name: 'Return value', text: 'Return the fewest removals or additions needed instead of a boolean by counting how often the low end is forced upward or the high end goes negative.' },
  ],
  patterns: [
    { name: 'Range instead of guess', text: 'Each wildcard could mean several counts, so the scan keeps the lowest and highest possible open counts rather than choosing one.' },
    { name: 'Clamp the low end', text: 'The low end never drops below zero, because a negative open count is only a sign that extra closes were absorbed by wildcards.' },
    { name: 'Fail on the high end', text: 'If even the most generous choice leaves a negative count, no assignment of the wildcards can make the string valid, so the scan stops early.' },
  ],
};
