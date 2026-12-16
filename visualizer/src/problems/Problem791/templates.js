// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count then emit.
import { python } from './algorithm'

const SIMILAR = [
  { number: 451, title: "Sort Characters By Frequency", relation: 'similar_to', pattern: "same count then emit idea" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "same count then emit idea" },
];

export const template = {
  category: "Counting",
  pattern: "Count then emit",
  templateName: "counting-custom-order",
  title: "Custom Sort String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Order", text: "Swap the rule to sort by another key." },
    { name: "Leftovers", text: "Append unlisted letters after the ordered ones." },
  ],
  patterns: [
    { name: "Letter counts", text: "A count array or map holds frequencies." },
    { name: "Emit in order", text: "Output each letter count times." },
  ],
};
