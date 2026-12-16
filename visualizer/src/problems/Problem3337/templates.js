// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3335, title: "Total Characters in String After Transformations I", relation: "similar_to", pattern: "same rule with small input" },
  { number: 1220, title: "Count Vowels Permutation", relation: "similar_to", pattern: "letter transitions raised to a power" },
];

export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "total-characters-in-string-after-transformations-ii",
  title: "Total Characters in String After Transformations II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Matrix power", text: "The step can be written as a 26 by 26 matrix raised to the power t." },
    { name: "Long transformations", text: "Use exponentiation by squaring so t costs about log t multiplications." },
    { name: "Modulo", text: "Take every product modulo the stated number." },
  ],
  patterns: [
    { name: "Count per letter", text: "Keep how many letters of each type exist." },
    { name: "Transition matrix", text: "Letter i becomes the next nums[i] letters." },
  ],
};
