// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "maximum-xor-after-operations",
  title: "Maximum XOR After Operations",
  similarProblems: [
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "choose bits greedily from the high end" },
    { number: 2275, title: "Largest Combination With Bitwise AND Greater Than Zero", relation: "similar_to", pattern: "reason bit by bit across all numbers" },
  ],
  code: python,
  commonChanges: [
    { name: "AND version", text: "If operations can only set bits, the maximum is reached by the all-numbers OR under the right operation." },
    { name: "Fixed subset", text: "If only some positions may change, OR those numbers fully and take the others as given." },
  ],
  patterns: [
    { name: "Clear only", text: "Each operation can only turn bits off, so no bit absent from every number can ever appear." },
    { name: "OR of all", text: "Every bit that is present in some number can be kept, so the answer is the OR." },
  ],
};
