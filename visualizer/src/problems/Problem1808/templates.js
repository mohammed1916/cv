// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: integer break into threes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 343, title: "Integer Break", relation: "variation_of", pattern: "split a total into parts that maximise the product" },
  { number: 2513, title: "Minimize the Maximum of Two Arrays", relation: "similar_to", pattern: "split a count into parts with a bound" },
  { number: 1399, title: "Count Largest Group", relation: "similar_to", pattern: "group integers by a digit rule" },
];

const CODE = "def max_nice_divisors(prime_factors):\n    MOD = 10 ** 9 + 7\n    n = prime_factors\n    if n <= 3:\n        return n\n    if n % 3 == 0:\n        return pow(3, n // 3, MOD)\n    if n % 3 == 1:\n        return 4 * pow(3, (n - 4) // 3, MOD) % MOD\n    return 2 * pow(3, (n - 2) // 3, MOD) % MOD\n";

export const template = {
  category: "Math",
  pattern: "Integer break into threes",
  templateName: "integer-break-threes",
  title: "Maximize Number of Nice Divisors",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Small input", text: "Totals up to 3 are their own answer." },
    { name: "Remainder cases", text: "The remainder after dividing by 3 chooses the leftover factor." },
    { name: "Modulo", text: "Large powers are reduced modulo 10^9+7." },
  ],
  patterns: [
    { name: "Use threes", text: "Parts of size 3 give the largest product." },
    { name: "Fast power", text: "Modular exponentiation computes the large power quickly." },
    { name: "Remainder table", text: "Only three cases need handling." },
  ],
};
