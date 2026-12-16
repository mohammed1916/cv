// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Direct scan",
  templateName: "valid-subarrays-with-matching-sum-digits-i",
  title: "Valid Subarrays With Matching Sum Digits I",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "every subarray sum is built by extending one end" },
    { number: 974, title: "Subarray Sums Divisible by K", relation: "similar_to", pattern: "count subarrays by a property of their sum" },
  ],
  code: python,
  commonChanges: [
    { name: "Different digit test", text: "Swap the first-digit and last-digit check for another test on the sum, such as parity or divisibility." },
    { name: "Faster counting", text: "If the test is about the sum modulo something, use prefix sums and a counter instead of two loops." },
    { name: "Negative values", text: "Convert the absolute value to a string, because a minus sign would change the first character." },
  ],
  patterns: [
    { name: "Direct scan", text: "Grow each subarray from every start, read the first and last digits of its sum, and count matches." },
    { name: "Running total", text: "Add one element at a time so each subarray sum costs constant extra work." },
    { name: "Digits by string", text: "Turn the sum into text and compare its first and last characters." },
  ],
};
