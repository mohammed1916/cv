// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// One side follows a Fibonacci-style count with no adjacent houses; the two sides are independent, so square it.

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "a two-term recurrence" },
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "no two adjacent choices" },
  { number: 509, title: "Fibonacci Number", relation: "general_pattern", pattern: "the same recurrence on one side" },
];

const CODE = `def house_ways(n):
    MOD = 1000000007
    if n == 1:
        one_side = 2
    else:
        a, b = 1, 2
        for _ in range(3, n + 1):
            a, b = b, (a + b) % MOD
        one_side = b
    return one_side * one_side % MOD
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Two-term recurrence with a squared answer",
  templateName: "fib-recurrence-square",
  title: "Ways to place houses on both sides of a street",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Adjacency rule", text: "Change the recurrence when adjacent plots may be used." },
    { name: "Sides", text: "Drop the square when only one side exists." },
    { name: "Modulus", text: "Keep the modulus from the statement." },
  ],
  patterns: [
    { name: "Independent sides", text: "Each side is counted alone, so the answer is a product." },
    { name: "Rolling pair", text: "Only the last two values are needed to step the recurrence." },
    { name: "Square at the end", text: "Squaring applies after the one-side count is known." },
  ],
};
