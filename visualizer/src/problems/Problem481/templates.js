// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String simulation",
  pattern: "Self-driven generation",
  templateName: "self-driven-generation",
  title: "Magical String",
  similarProblems: [
    { number: 38, title: "Count and Say", relation: 'similar_to', pattern: "self-driven generation" },
    { number: 443, title: "String Compression", relation: 'similar_to', pattern: "self-driven generation" },
  ],
  code: python,
  commonChanges: [
    { name: "Alphabet", text: "Use other digits by changing the alternation rule." },
    { name: "Counting target", text: "Count twos instead of ones by changing what is tallied." },
  ],
  patterns: [
    { name: "Two pointers", text: "One pointer reads run lengths while another writes the new characters." },
    { name: "Alternate the digit", text: "After each run, flip between one and two." },
  ],
};
