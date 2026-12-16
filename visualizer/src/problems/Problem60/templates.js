// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Factorial number system",
  templateName: "kth-permutation-factorial",
  title: "Permutation Sequence",
  similarProblems: [
    { number: 46, title: "Permutations", relation: 'similar_to', pattern: "factorial number system" },
    { number: 31, title: "Next Permutation", relation: 'similar_to', pattern: "factorial number system" },
    { number: 47, title: "Permutations II", relation: 'similar_to', pattern: "factorial number system" },
  ],
  code: python,
  commonChanges: [
    { name: "Zero based k", text: "Subtract one from k so blocks divide evenly." },
    { name: "Repeated values", text: "Divide by the factorials of repeat counts to rank multiset orderings." },
  ],
  patterns: [
    { name: "Block size", text: "Each leading digit owns a block of factorial size." },
    { name: "Remove used", text: "Remove each chosen digit from the pool so later blocks shrink." },
  ],
};
