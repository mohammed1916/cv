// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Repeated division by the base",
  templateName: "repeated-division-by-the-base",
  title: "Base 7",
  similarProblems: [
    { number: 168, title: "Excel Sheet Column Title", relation: 'similar_to', pattern: "repeated division by the base" },
    { number: 405, title: "Convert a Number to Hexadecimal", relation: 'similar_to', pattern: "repeated division by the base" },
    { number: 1017, title: "Convert to Base -2", relation: 'similar_to', pattern: "repeated division by the base" },
  ],
  code: python,
  commonChanges: [
    { name: "Base", text: "Replace seven with another base and the digits follow." },
    { name: "Sign", text: "Handle the sign first and convert the absolute value." },
  ],
  patterns: [
    { name: "Remainder order", text: "Remainders come out lowest digit first, so reverse them." },
    { name: "Zero case", text: "The loop never runs for zero, so return zero directly." },
  ],
};
