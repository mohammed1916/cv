import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Two parity patterns",
  templateName: "two-parity-pattern",
  title: "Minimum operations to make array parity alternating",
  similarProblems: [
    { number: 2170, title: "Minimum Operations to Make the Array Alternating", relation: "similar_to", pattern: "try the possible alternating patterns and keep the cheaper" },
    { number: 1827, title: "Minimum Operations to Make the Array Increasing", relation: "similar_to", pattern: "cost per element to meet a pattern" },
    { number: 3011, title: "Find if Array Can Be Sorted", relation: "similar_to", pattern: "parity or bit properties of array values" },
  ],
  code: python,
  commonChanges: [
    { name: "Cost per change", text: "If a wrong element can be fixed in more than one way, take the cheapest way for each." },
    { name: "Spread objective", text: "The answer also tracks the smallest spread among the fixed values, so keep candidates per position." },
    { name: "Three patterns", text: "With a modulus larger than two, try each offset instead of two." },
  ],
  patterns: [
    { name: "Try both patterns", text: "Even-first and odd-first are the only two alternating parity patterns." },
    { name: "Local fix", text: "A wrong parity is fixed by a step of one up or down." },
  ],
};
