// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the best-by-key scan: find the best value of a key, then add the values that match it.

const SIMILAR = [
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'sum values that pass a count test' },
  { number: 2535, title: 'Difference Between Element Sum and Digit Sum of an Array', relation: 'similar_to', pattern: 'combine digit-level work with a running sum' },
];

const CODE = `def sum_max_digit_range(nums):
    def digit_range(x):
        digits = [int(d) for d in str(x)]
        return max(digits) - min(digits)
    best = -1
    total = 0
    for x in nums:
        r = digit_range(x)
        if r > best:
            best = r
            total = x
        elif r == best:
            total += x
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Best key then sum',
  templateName: 'best-key-sum',
  title: 'Sum of integers with maximum digit range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key', text: 'Change the key function for each number.' },
    { name: 'Ties', text: 'Add every value that ties the best key.' },
    { name: 'Reset', text: 'Reset the total whenever a strictly better key appears.' },
  ],
  patterns: [
    { name: 'Best key', text: 'Track the best key value and the total of values that reach it.' },
    { name: 'Tie handling', text: 'Equal keys add to the running total.' },
    { name: 'Digit view', text: 'Work with digits as a list when the key depends on them.' },
  ],
};
