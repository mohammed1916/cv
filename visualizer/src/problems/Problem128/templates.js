// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the set-membership method: put every value in a hash set, then start counting only from values whose predecessor is absent.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'measure the longest chain of related values, but the order of the array matters there' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a hash set answers membership in constant time, and the same set can detect repeats' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash lookup for a needed partner value replaces a nested scan' },
];

const CODE = `def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for value in values:
        if value - 1 not in values:
            length = 1
            while value + length in values:
                length += 1
            best = max(best, length)
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Set membership with run starts',
  templateName: 'run-start-hash-set',
  title: 'Longest consecutive sequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run rule', text: 'Change the step between neighbours (for example, a fixed gap of k) and the membership check changes with it, while the start-of-run test stays the same.' },
    { name: 'Return value', text: 'Return the run itself, its start value, or the number of runs of length at least k; the set and the start test are unchanged.' },
    { name: 'Duplicates', text: 'The set removes repeats, so duplicate values never extend a run; if repeats must count, keep a count per value instead of a plain set.' },
  ],
  patterns: [
    { name: 'Count from the start only', text: 'A value whose predecessor is present belongs to a run that is already being counted, so skipping it keeps each run visited once.' },
    { name: 'Membership instead of sorting', text: 'Checking whether a neighbour exists is a constant-time lookup, which avoids sorting the whole input.' },
    { name: 'Walk forward while present', text: 'From a run start, extend one step at a time until the next value is missing; the total work across all starts is linear.' },
  ],
};
