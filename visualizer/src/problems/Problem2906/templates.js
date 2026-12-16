// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def product_matrix(grid, mod):
    flat = [v for row in grid for v in row]
    n = len(flat)
    prefix = [1] * (n + 1)
    for i, v in enumerate(flat):
        prefix[i + 1] = prefix[i] * v % mod
    out = [0] * n
    suffix = 1
    for i in range(n - 1, -1, -1):            # walk from the right
        out[i] = prefix[i] * suffix % mod     # product of everything except flat[i]
        suffix = suffix * flat[i] % mod
    cols = len(grid[0])
    return [out[r * cols : (r + 1) * cols] for r in range(len(grid))]
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix and suffix products',
  templateName: 'prefix-suffix-product-matrix',
  title: 'Construct product matrix',
  similarProblems: [
    { number: 238, title: "Product of Array Except Self", relation: "variation_of", pattern: "prefix and suffix products over a flat array" },
    { number: 724, title: "Find Pivot Index", relation: "similar_to", pattern: "prefix and suffix totals around a position" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Modulus", text: "Reduce after every multiplication so values stay small." },
    { name: "Shape", text: "Flatten the grid in row order, then cut it back into rows of the original width." },
  ],
  patterns: [
    { name: "Two passes", text: "One pass builds prefixes, one pass from the right applies suffixes." },
    { name: "Exclude self", text: "Multiply the prefix before an index by the suffix after it, never including the value itself." },
    { name: "Prefix then suffix", text: "First fill each cell with the product before it, then multiply by the product after it." },
  ],
};
