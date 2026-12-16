// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Catalan recurrence",
  templateName: "problem1259-main",
  title: "Handshakes That Don't Cross",
  similarProblems: [
    {
      "number": 96,
      "title": "Unique Binary Search Trees",
      "relation": "similar_to",
      "pattern": "Catalan numbers"
    },
    {
      "number": 22,
      "title": "Generate Parentheses",
      "relation": "similar_to",
      "pattern": "counted by the same recurrence"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Modulo answer", text: "Apply the modulo at each sum step." },
    { name: "Closed form", text: "Use the binomial formula for the Catalan number instead of the table." },
  ],
  patterns: [
    { name: "Split at the first chord", text: "The chord from person 0 splits the circle into two independent arcs." },
    { name: "Product of arcs", text: "Multiply the counts of the two arcs and add over every split." },
  ],
};
