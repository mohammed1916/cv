// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each position takes the character k places ahead, wrapping around the end of the string.

const SIMILAR = [
  { number: 1544, title: "Make The String Great", relation: "general_pattern", pattern: "a string walk with a rule" },
  { number: 2000, title: "Reverse Prefix of Word", relation: "general_pattern", pattern: "string operations by index" },
  { number: 6, title: "Zigzag Conversion", relation: "general_pattern", pattern: "index arithmetic over a string" },
];

const CODE = `def encrypt(s, k):
    n = len(s)
    return "".join(s[(i + k) % n] for i in range(n))
`;

export const template = {
  category: "String",
  pattern: "Shift each character by a fixed step",
  templateName: "shift-with-wrap",
  title: "Find the encrypted string",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Direction", text: "Use minus k for a shift to the left." },
    { name: "Alphabet", text: "Shift letters on a 26-letter wheel when the rule is alphabetic." },
    { name: "Empty input", text: "Return the input when it is empty." },
  ],
  patterns: [
    { name: "Modular index", text: "The modulus wraps the index back to the start." },
    { name: "One pass", text: "Each output position is computed directly." },
    { name: "Index arithmetic", text: "The shift is a single formula." },
  ],
};
