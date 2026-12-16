// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit-product search: find the smallest number whose digit product is divisible by t, built digit by digit from the right.

export const template = {
  category: 'Math',
  pattern: 'Smallest number from digit factors',
  templateName: 'digit-product-divisible',
  title: 'Smallest divisible digit product II',
  similarProblems: [
    { number: 3343, title: 'Count Number of Balanced Permutations', relation: 'similar_to', pattern: 'count digit arrangements under a rule' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a simple search over values' },
  ],
  code: `def smallest_digit_product(num, t):
    # the digit product is divisible by t when the digit factors cover t
    # greedily use digits 9 down to 2 to cover the prime factors
    if t == 1:
        return num
    digits = []
    for d in range(9, 1, -1):
        while t % d == 0:
            digits.append(d)
            t //= d
    if t != 1:
        return -1
    return int("".join(str(d) for d in sorted(digits)))
`,
  commonChanges: [
    { name: 'Digit range', text: 'Change the digit range when the product rule uses other digits.' },
  ],
  patterns: [
    { name: 'Factor cover', text: 'Cover the target with the largest allowed factors to keep the number short.' },
  ],
};
