import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Digit rule on a number and its digit sum",
  templateName: "count-fancy-numbers-in-a-range",
  title: "Count Fancy Numbers in a Range",
  similarProblems: [
    { number: 233, title: "Number of Digit One", relation: "similar_to", pattern: "count numbers in a range by digit structure" },
    { number: 902, title: "Numbers At Most N Given Digit Set", relation: "similar_to", pattern: "count numbers up to a bound by digit position" },
    { number: 357, title: "Count Numbers with Unique Digits", relation: "similar_to", pattern: "count numbers that satisfy a digit property" },
  ],
  code: python,
  commonChanges: [
    { name: "Different digit property", text: "Replace strictly monotone digits with the statement property, such as distinct digits." },
    { name: "Count up to r minus up to l-1", text: "Answer a range as the count up to r minus the count up to l-1 with a digit DP." },
    { name: "Use the digit sum or not", text: "Drop the digit-sum branch if only the number itself must be good." },
  ],
  patterns: [
    { name: "Few good numbers", text: "Strictly monotone numbers have at most ten digits and are few, so they can be listed." },
    { name: "Fancy test", text: "A number is fancy when it is good or its digit sum is good." },
  ],
};
