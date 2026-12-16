// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count against a threshold: test each value and count the ones that meet the target.

const SIMILAR = [
  { number: 2824, title: 'Count Pairs Whose Sum is Less than Target', relation: 'similar_to', pattern: 'count values that pass a numeric threshold' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass with a comparison' },
];

const CODE = `def numberOfEmployeesWhoMetTarget(hours, target):
    return sum(1 for h in hours if h >= target)
`;

export const template = {
  category: 'Arrays',
  pattern: 'Threshold count',
  templateName: 'threshold-count',
  title: 'Number of employees who met the target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Change the comparison to strictly greater or to a range.' },
    { name: 'Input', text: 'Read hours from another source with the same test.' },
  ],
  patterns: [
    { name: 'Count matches', text: 'One pass counts every item that meets the target.' },
    { name: 'Single test', text: 'The rule is applied the same way to each item.' },
  ],
};
