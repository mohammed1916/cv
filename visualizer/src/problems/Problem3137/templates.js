// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Hash Table approach",
  templateName: "minimum-number-of-operations-to-make-word-k-periodic",
  title: "Minimum Number of Operations to Make Word K-Periodic",
  similarProblems: [
    { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'test a string for a repeating block' },
    { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'find the most frequent value' },
  ],
  code: python,
  commonChanges: [
    { name: 'Partial block', text: 'If the length is not a multiple of k, the last block is shorter and needs a different rule.' },
    { name: 'Cost per block', text: 'Charge a different cost for changing one block.' },
  ],
  patterns: [
    { name: 'Split into blocks', text: 'Cut the word into pieces of length k.' },
    { name: 'Keep the most common', text: 'Operations equal the number of blocks minus the count of the commonest.' },
  ],
};
