// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Repeated squaring",
  templateName: "sum-of-decoded-numbers",
  title: "Sum of Decoded Numbers",
  similarProblems: [
    { number: 50, title: "Pow(x, n)", relation: "similar_to", pattern: "fast power by squaring" },
    { number: 1922, title: "Count Good Numbers", relation: "similar_to", pattern: "modular power with a large exponent" },
    { number: 372, title: "Super Pow", relation: "similar_to", pattern: "modular power where the exponent is huge" },
  ],
  code: python,
  commonChanges: [
    { name: "Different modulus", text: "Change the modulus constant; the squaring loop stays the same." },
    { name: "Exponent is huge", text: "If the exponent is given as digits, reduce it by one digit at a time using power rules." },
    { name: "Built-in power", text: "In Python, pow(base, exp, mod) does the same job in one call." },
  ],
  patterns: [
    { name: "Binary exponentiation", text: "Square the base each step and multiply into the result when the exponent bit is 1." },
    { name: "Decode then power", text: "Split each encoded value into base and exponent using its last digit as the width." },
    { name: "Running total", text: "Add each power into the total modulo the prime." },
  ],
};
