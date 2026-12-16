// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Digit-wise modular power",
  "templateName": "super-pow",
  "title": "Super Pow",
  "similarProblems": [
    {
      "number": 50,
      "title": "Pow(x, n)",
      "relation": "similar_to",
      "pattern": "digit-wise modular power"
    },
    {
      "number": 1922,
      "title": "Count Good Numbers",
      "relation": "similar_to",
      "pattern": "digit-wise modular power"
    },
    {
      "number": 29,
      "title": "Divide Two Integers",
      "relation": "similar_to",
      "pattern": "digit-wise modular power"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Modulus",
      "text": "Change the modulus; the digit loop stays the same."
    },
    {
      "name": "Exponent size",
      "text": "Use Euler's theorem to shrink huge exponents."
    }
  ],
  "patterns": [
    {
      "name": "Digit step",
      "text": "a to the 10x plus d equals the tenth power of a to the x times a to the d."
    },
    {
      "name": "Reduce at each step",
      "text": "Take the remainder after every product."
    }
  ]
};
