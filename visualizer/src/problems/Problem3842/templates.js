import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Simulation",
  pattern: "Toggle a state array",
  templateName: "toggle-difference-array",
  title: "Toggle light bulbs",
  similarProblems: [
    { number: 319, title: "Bulb Switcher", relation: "similar_to", pattern: "flip lamp states over several rounds" },
    { number: 672, title: "Bulb Switcher II", relation: "similar_to", pattern: "toggle operations on a row of bulbs" },
  ],
  code: python,
  commonChanges: [
    { name: "Range toggles", text: "Flip a whole range with a difference array and prefix XOR." },
    { name: "Count only", text: "Keep a running count of on bulbs, adjusting by plus or minus one each toggle." },
    { name: "Larger bulb numbers", text: "Use a set of bulbs that are on instead of a fixed-size array." },
  ],
  patterns: [
    { name: "Parity decides", text: "A bulb is on if it was toggled an odd number of times." },
    { name: "Output in order", text: "Scan bulbs 1 to 100 so the answer is already sorted." },
  ],
};
