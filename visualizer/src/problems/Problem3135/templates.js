// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix and suffix match: keep the longest matched prefix and suffix that together cover one string.

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'match a string against a prefix or suffix' },
];

const CODE = `def make_equal(source, target):
    # the longest common prefix and suffix that a string can keep
    best = 0
    for k in range(min(len(source), len(target)) + 1):
        if source[:k] == target[:k]:
            best = max(best, k)
    return len(source) + len(target) - 2 * best
`;

export const template = {
  category: 'Strings',
  pattern: 'Common prefix and suffix',
  templateName: 'prefix-suffix-match',
  title: 'Equalize strings by adding or removing characters at ends',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Match side', text: 'Check the suffix as well when characters can be removed from both ends.' },
    { name: 'Cost', text: 'Change the cost formula when each edit costs something other than one.' },
  ],
  patterns: [
    { name: 'Kept middle', text: 'The characters that stay are a shared middle block.' },
    { name: 'Cost from kept size', text: 'Everything outside the kept block is removed or added.' },
  ],
};
