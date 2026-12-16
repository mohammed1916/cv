// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-sum scan: check each number in the range against the rule and add it to the total.

const SIMILAR = [
  { number: 1399, title: 'Count Largest Group', relation: 'similar_to', pattern: 'digit sums drive the grouping' },
  { number: 2180, title: 'Count Integers With Even Digit Sum', relation: 'similar_to', pattern: 'digit sum parity test' },
];

const CODE = `def sum_compatible_numbers(n, k):
    total = 0
    for x in range(1, n + 1):
        digit_sum = sum(int(d) for d in str(x))
        if digit_sum % k == 0:
            total += x
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Digit sum filter',
  templateName: 'digit-sum-filter',
  title: 'Sum of compatible numbers in a range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit rule', text: 'Change the digit sum test to the rule the task uses.' },
    { name: 'Range', text: 'Change the loop bounds when the range starts above one.' },
    { name: 'Large n', text: 'Count with digit dynamic programming when n is too large to scan.' },
  ],
  patterns: [
    { name: 'Filter and sum', text: 'Test each number and add the ones that pass.' },
    { name: 'Digit sum', text: 'Convert to a string or repeatedly divide by ten to get the digits.' },
    { name: 'Modular test', text: 'A remainder test decides the match.' },
  ],
};
