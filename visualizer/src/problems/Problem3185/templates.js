// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1010, title: "Pairs of Songs With Total Durations Divisible by 60", relation: "similar_to", pattern: "count pairs by remainder class" },
  { number: 3184, title: "Count Pairs That Form a Complete Day I", relation: "similar_to", pattern: "same rule with small input" },
];

export const template = {
  category: "Hash Table",
  pattern: "Complement remainders in one pass",
  templateName: "complement-remainders-one-pass",
  title: "Count Pairs That Form a Complete Day II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Period", text: "Change the modulus from 24 to the period in the statement." },
    { name: "Ordered pairs", text: "Count ordered pairs by multiplying class sizes without halving." },
    { name: "Two arrays", text: "For one item from each array, look up the complement in the other array counts." },
  ],
  patterns: [
    { name: "Complement lookup", text: "Before storing an item, add how many earlier items have the complement remainder." },
    { name: "Fixed table", text: "A table of one slot per remainder keeps the pass linear." },
    { name: "Zero class", text: "Remainder zero pairs with itself, handled by the negative modulo." },
  ],
};
