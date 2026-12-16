// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "prefix and suffix products" },
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "general_pattern", pattern: "gcd of values" },
];

const CODE = "from math import gcd\n\ndef split_array(nums):\n    left = 1\n    right = product_all(nums)\n    for i in range(len(nums) - 1):\n        left *= nums[i]\n        right //= nums[i]\n        if gcd(left, right) == 1:    # prefix and suffix share no prime\n            return i\n    return -1\n";

export const template = {
  category: "Prefix Products",
  pattern: "Prefix and suffix products with gcd",
  templateName: "prefix-suffix-gcd",
  title: "Split the Array to Make Coprime Products",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Prefix", text: "Products grow from the left." },
    { name: "Coprime test", text: "Two products are coprime when their gcd is one." },
    { name: "No split", text: "Return minus one if no split works." },
  ],
  patterns: [
    { name: "Running product", text: "Carry the prefix product forward." },
    { name: "gcd as test", text: "A gcd of one checks no shared factor." },
    { name: "Earliest split", text: "The first valid index is returned." },
  ],
};
