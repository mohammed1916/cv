// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the reachable-count check: count the characters that must be fixed and test each pattern against them.

const SIMILAR = [
  { number: 1839, title: 'Longest Substring Of All Vowels in Order', relation: 'similar_to', pattern: 'scan a string against an ordered rule' },
  { number: 2423, title: 'Remove Letter To Equalize Frequency', relation: 'similar_to', pattern: 'count characters, then test a change' },
];

const CODE = `def matches_some_reachable(s, patterns, can_reach):
    results = []
    for p in patterns:
        results.append(can_reach(s, p))
    return results
`;

export const template = {
  category: 'Strings',
  pattern: 'Reachable strings from counts',
  templateName: 'reachable-pattern-check',
  title: 'Transform a binary string using subsequence sort',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the rule that moves characters.' },
    { name: 'Pattern symbols', text: 'Handle question marks as either character when they match.' },
    { name: 'Count check', text: 'Compare the counts of zeros and ones before testing positions.' },
  ],
  patterns: [
    { name: 'Counts first', text: 'The number of zeros is fixed, so compare counts before positions.' },
    { name: 'Per pattern', text: 'Each pattern is checked on its own.' },
    { name: 'Wildcards', text: 'Question marks can absorb either character.' },
  ],
};
