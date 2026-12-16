// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Greedy bit-run placement",
  templateName: "lexicographically-largest-power-array",
  title: "Lexicographically Largest Power Array",
  similarProblems: [
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "greedy decisions made bit by bit" },
    { number: 2871, title: "Split Array Into Maximum Number of Subarrays", relation: "similar_to", pattern: "bitwise AND that can only lose bits" },
  ],
  code: python,
  commonChanges: [
    { name: "Bit width", text: "Change the 15-bit mask if values need more bits." },
    { name: "AND to OR", text: "With OR the mask grows instead of shrinks, so choose by how many new bits an item adds." },
    { name: "Tie breaking", text: "When two items have the same masked value, the first in the pool wins; use a different order if the statement needs one." },
  ],
  patterns: [
    { name: "Largest masked value", text: "At each position pick the item with the largest value under the still-unbroken bits." },
    { name: "Mask shrinks", text: "AND the mask with the chosen item; each bit it clears is fixed at that position." },
    { name: "Unbroken bits", text: "Bits never cleared by the end get position n." },
  ],
};
