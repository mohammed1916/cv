// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "gcd and lcm of a list" },
  { number: 2447, title: "Number of Subarrays With GCD Equal to K", relation: 'similar_to', pattern: "the same scan with gcd" },
  { number: 1071, title: "Greatest Common Divisor of Strings", relation: 'similar_to', pattern: "gcd reasoning" },
];

export const template = {
  category: "Math",
  pattern: "Extend from each start with a running LCM",
  templateName: "number-of-subarrays-with-lcm-equal-to-k",
  title: "Number of Subarrays With LCM Equal to K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "GCD version", text: "Use gcd and stop when it falls below k." },
    { name: "Early break", text: "Stop as soon as the LCM no longer divides k." },
  ],
  patterns: [
    { name: "Running LCM", text: "Update the LCM as each new value joins." },
    { name: "Divides k", text: "Once the LCM stops dividing k, extending cannot help." },
  ],
};
