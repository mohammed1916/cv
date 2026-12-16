// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running-gcd and running-lcm scan: track the gcd and lcm of each window and keep the best product.

export const template = {
  category: 'Number Theory',
  pattern: 'Running gcd and lcm per window',
  templateName: 'equal-product-window',
  title: 'Maximum subarray with equal products',
  similarProblems: [
    { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'gcd over subsets' },
    { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
  ],
  code: `from math import gcd, lcm
from functools import reduce

def max_equal_product_length(nums):
    best = 0
    n = len(nums)
    for i in range(n):
        for j in range(i, n):
            window = nums[i:j + 1]
            # the product equals the product of gcd and lcm for the window
            prod = 1
            for x in window:
                prod *= x
            if prod == reduce(gcd, window) * reduce(lcm, window):
                best = max(best, j - i + 1)
    return best
`,
  commonChanges: [
    { name: 'Equality rule', text: 'Change the equal-product test; the window scan stays.' },
  ],
  patterns: [
    { name: 'Gcd and lcm', text: 'Product equals gcd times lcm for a pair, so window checks reduce to these two values.' },
  ],
};
