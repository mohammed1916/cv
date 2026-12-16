import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "One cheapest sink and the rest at second smallest",
  templateName: "maximize-sum-of-device-ratings",
  title: "Maximize Sum of Device Ratings",
  similarProblems: [
    { number: 1561, title: "Maximum Number of Coins You Can Get", relation: "similar_to", pattern: "sort and take a fixed rank from groups" },
    { number: 1005, title: "Maximize Sum Of Array After K Negations", relation: "similar_to", pattern: "greedy choice of the smallest item" },
  ],
  code: python,
  commonChanges: [
    { name: "Several transfers", text: "Allow more than one move and keep the sink devices that benefit the most." },
    { name: "Largest rating", text: "Use the largest value as the rating if the rule changes from smallest to largest." },
    { name: "Single unit", text: "A device with one unit cannot give without becoming empty, so nothing moves." },
  ],
  patterns: [
    { name: "Sort each device", text: "Each device sorted gives its smallest and second smallest unit." },
    { name: "One shared sink", text: "All but one device give away their smallest unit and are rated by the second smallest; the sink receives it." },
  ],
};
