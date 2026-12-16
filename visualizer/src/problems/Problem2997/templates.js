import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-number-of-operations-to-make-array-xor-equal-to-k",
  title: "Minimum Number of Operations to Make Array XOR Equal to K",
  similarProblems: [
    { number: 1318, title: "Minimum Flips to Make a OR b Equal to c", relation: "similar_to", pattern: "count bit differences" },
    { number: 136, title: "Single Number", relation: "similar_to", pattern: "XOR cancels equal values" },
    { number: 1486, title: "XOR Operation in an Array", relation: "prerequisite", pattern: "fold an array with XOR" },
  ],
  code: python,
  commonChanges: [
    { name: "AND or OR", text: "The cost counts per bit would change if the combiner were OR." },
    { name: "Several targets", text: "For many targets, reuse the array XOR and recompute only popcount(xor ^ k)." },
  ],
  patterns: [
    { name: "Minimum Number of Operations to Make Array XOR Equal to K", text: "Fold the array with XOR, then count the bits where that result differs from k, since each bit flip fixes one." },
    { name: "Fold with XOR", text: "XOR the whole array to one value." },
    { name: "Differing bits", text: "The answer is the number of bits in which that value differs from k." },
  ],
};
