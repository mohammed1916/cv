// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1524, title: "Number of Sub-arrays With Odd Sum", relation: "similar_to", pattern: "track odd and even prefix totals" },
  { number: 940, title: "Distinct Subsequences II", relation: "similar_to", pattern: "dp counts of subsequences" },
];

export const template = {
  category: "Array",
  pattern: "Track odd and even subset counts",
  templateName: "number-of-subsequences-with-odd-sum",
  title: "Number of Subsequences with Odd Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even sum", text: "Return the even count by swapping the two states at the end." },
    { name: "Modulo", text: "Take counts modulo the stated number as they grow." },
    { name: "Empty set", text: "Decide whether the empty subsequence counts, since its sum is zero." },
  ],
  patterns: [
    { name: "Two counts", text: "Keep the number of subsequences with an even sum and with an odd sum." },
    { name: "Odd item", text: "An odd item swaps the counts, an even item doubles each." },
  ],
};
