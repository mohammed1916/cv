import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Place a bulb at the leftmost dark spot",
  templateName: "approach-greedy-leftmost-unlit-position",
  title: "Minimum Lights to Illuminate a Road",
  similarProblems: [
    { number: 1326, title: "Minimum Number of Taps to Open to Water a Garden", relation: "similar_to", pattern: "cover a line with intervals using the fewest" },
    { number: 45, title: "Jump Game II", relation: "similar_to", pattern: "greedy cover from left to right" },
    { number: 452, title: "Minimum Number of Arrows to Burst Balloons", relation: "similar_to", pattern: "fewest points to cover intervals" },
  ],
  code: python,
  commonChanges: [
    { name: "Different reach", text: "Change the reach of the new bulb to the statement value." },
    { name: "Choose the position", text: "If the bulb can go anywhere, place it so its range ends at the leftmost dark spot." },
    { name: "Count dark cells", text: "Return the number of dark cells instead of bulbs." },
  ],
  patterns: [
    { name: "Leftmost dark point", text: "Scan left to right; the first unlit position must be lit by a new bulb." },
    { name: "Push right", text: "Place the bulb as far right as it still covers the dark point, to light the most ground beyond." },
  ],
};
