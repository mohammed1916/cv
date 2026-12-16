// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans the array in blocks of increasing values and adds each block's product.

const SIMILAR = [
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'split the array into strictly increasing runs in one scan' },
  { number: 2110, title: 'Number of Smooth Descent Periods of a Stock', relation: 'similar_to', pattern: 'split a sequence into runs by a neighbour rule' },
];

const CODE = `MOD = 10**9 + 7

def sum_increasing_product_blocks(nums):
    total = 0
    block = []
    for x in nums:
        if block and x <= block[-1]:
            prod = 1
            for v in block:
                prod = prod * v % MOD
            total = (total + prod) % MOD
            block = []
        block.append(x)
    if block:
        prod = 1
        for v in block:
            prod = prod * v % MOD
        total = (total + prod) % MOD
    return total
`;

export const template = {
  category: 'Scanning',
  pattern: 'Split into increasing blocks',
  templateName: 'increasing-block-scan',
  title: 'Sum of increasing product blocks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block rule', text: 'Change the break test if blocks must be non-decreasing or have a size limit.' },
    { name: 'Aggregate', text: 'Replace the product with a sum or maximum for the block measure the statement uses.' },
  ],
  patterns: [
    { name: 'Single scan', text: 'Each element joins or ends one block, so the scan is linear.' },
    { name: 'Modular product', text: 'Take the modulus after each multiplication to keep values small.' },
  ],
};
