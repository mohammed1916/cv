import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Prefix and suffix gcd with one removal",
  templateName: "maximum-valid-split-positions-ii",
  title: "Maximum Valid Split Positions II",
  similarProblems: [
    { number: 2584, title: "Split the Array to Make Coprime Products", relation: "similar_to", pattern: "compare a left part and a right part at every split" },
    { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "prefix and suffix summaries combined at each position" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster removals", text: "Each removal rebuilds both gcd arrays. Prefix and suffix tables over the original array can score a removal without a rebuild." },
    { name: "Different summary", text: "Replace gcd with sum, xor or product; the prefix and suffix pattern is the same." },
    { name: "No removal", text: "The answer also considers the array with nothing removed." },
  ],
  patterns: [
    { name: "Prefix and suffix gcd", text: "pre[i] is the gcd of the first i items and suf[i] the gcd of the rest." },
    { name: "Count equal splits", text: "A split at i is valid when pre[i] equals suf[i]." },
    { name: "Try each removal", text: "Score the array with each single item removed and keep the best." },
  ],
};
