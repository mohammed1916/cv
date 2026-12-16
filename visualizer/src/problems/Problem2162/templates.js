// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the cheapest way to type a cooking time using the keypad, counting finger moves and pushes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 17, title: "Letter Combinations of a Phone Number", relation: 'similar_to', pattern: "keypad input" },
  { number: 1344, title: "Angle Between Hands of a Clock", relation: 'similar_to', pattern: "clock arithmetic" },
  { number: 273, title: "Integer to English Words", relation: 'similar_to', pattern: "convert a number to a formatted form" },
];

export const template = {
  category: "Enumeration",
  pattern: "Small candidate set",
  templateName: "candidate-costing",
  title: "Minimum Cost to Set Cooking Time",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different keypad", text: "Change the cost of each press." },
    { name: "Cap seconds", text: "Limit the second field differently." },
  ],
  patterns: [
    { name: "Few candidates", text: "Only two splits are valid." },
    { name: "Cost of a path", text: "Add a move cost for each change of digit." },
  ],
};
