// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Prefix remainder counts",
  templateName: "problem974-prefix-remainder-counts",
  title: "Subarray Sums Divisible by K",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums with a map" },
    { number: 523, title: "Continuous Subarray Sum", relation: 'similar_to', pattern: "remainders of prefix sums" },
    { number: 1590, title: "Make Sum Divisible by P", relation: 'similar_to', pattern: "prefix remainder lookup" },
  ],
  code: python,
  commonChanges: [
    { name: "Negative remainder", text: "Normalise the remainder into 0 to k - 1 before counting." },
    { name: "Pair count", text: "Each new prefix adds the count of earlier prefixes with the same remainder." },
  ],
  patterns: [
    { name: "Equal remainders", text: "Two prefixes with the same remainder bound a divisible subarray." },
    { name: "Seed with zero", text: "Start the count with remainder 0 seen once." },
  ],
};
