// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1641, title: "Count Sorted Vowel Strings", relation: "similar_to", pattern: "a count of sequences as a binomial choice" },
  { number: 1359, title: "Count All Valid Pickup and Delivery Options", relation: "similar_to", pattern: "count arrangements with a product formula" },
];

const CODE = "MOD = 10**9 + 7\n\ndef sets_of_segments(n, k):\n    # 2k endpoints chosen from n + k - 1 slots\n    m = n + k - 1\n    r = 2 * k\n    num = den = 1\n    for i in range(r):\n        num = num * (m - i) % MOD\n        den = den * (i + 1) % MOD\n    return num * pow(den, MOD - 2, MOD) % MOD\n";

export const template = {
  category: "Combinatorics",
  pattern: "Choose from stars and bars",
  templateName: "stars-and-bars-choose",
  title: "Number of Sets of K Non-Overlapping Line Segments",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Segment count", text: "k segments need 2k endpoints, so the choice size doubles." },
    { name: "Shared endpoints", text: "Segments may touch, which adds k-1 extra slots." },
    { name: "Modulus", text: "The answer is taken mod a prime, so division uses an inverse." },
  ],
  patterns: [
    { name: "Slots and choices", text: "Count placements by choosing positions from a row." },
    { name: "Inverse for division", text: "A modular inverse replaces division by the denominator." },
    { name: "Closed form", text: "One binomial value avoids a table of states." },
  ],
};
