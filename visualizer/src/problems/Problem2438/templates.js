// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 372, title: "Super Pow", relation: "general_pattern", pattern: "modular exponentiation by squaring" },
  { number: 50, title: "Pow(x, n)", relation: "general_pattern", pattern: "fast power by halving the exponent" },
];

const CODE = "MOD = 10**9 + 7\n\ndef range_products(n, queries):\n    powers = []                          # powers of two that sum to n\n    bit = 1\n    while n:\n        if n & 1:\n            powers.append(bit)\n        bit <<= 1\n        n >>= 1\n    out = []\n    for l, r in queries:\n        p = 1\n        for e in powers[l:r + 1]:\n            p = p * e % MOD\n        out.append(p)\n    return out\n";

export const template = {
  category: "Math",
  pattern: "Powers of two as a product",
  templateName: "powers-product-mod",
  title: "Range Product Queries of Powers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Powers list", text: "The binary digits of n give the powers." },
    { name: "Range", text: "Each query multiplies a slice of that list." },
    { name: "Modulus", text: "Products are reduced mod 1e9+7." },
  ],
  patterns: [
    { name: "Binary decomposition", text: "Bits of n become the building blocks." },
    { name: "Prefix products", text: "Precompute products to answer ranges quickly." },
    { name: "Modular product", text: "Reduce after each multiplication." },
  ],
};
