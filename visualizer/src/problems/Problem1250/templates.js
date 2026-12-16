// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Greatest common divisor fold",
  templateName: "problem1250-main",
  title: "Check If It Is a Good Array",
  similarProblems: [
    {
      "number": 1071,
      "title": "Greatest Common Divisor of Strings",
      "relation": "similar_to",
      "pattern": "gcd reasoning"
    },
    {
      "number": 1979,
      "title": "Find Greatest Common Divisor of Array",
      "relation": "similar_to",
      "pattern": "gcd over an array"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Target other than one", text: "Check divisibility of the target by the overall divisor." },
    { name: "Early exit", text: "Stop as soon as the running divisor reaches one." },
  ],
  patterns: [
    { name: "Bezout identity", text: "Integer combinations reach exactly the multiples of the gcd." },
    { name: "Running gcd", text: "Fold the gcd over the values." },
  ],
};
