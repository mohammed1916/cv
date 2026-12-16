// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Circular range between two points.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'positions that wrap around a circle' },
  { number: 189, title: "Rotate Array", relation: 'similar_to', pattern: "wrapping around a circle with modulo" },
];

export const template = {
  category: "Math",
  pattern: "Circular range between two points",
  templateName: "circular-range",
  title: "Most Visited Sector in  a Circular Track",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count visits", text: "Count the visits to each sector with a simulation." },
    { name: "Least visited", text: "Return the least visited sectors." },
  ],
  patterns: [
    { name: "Start and end", text: "The full laps add equal counts, so only the ends matter." },
    { name: "Wrap with modulo", text: "A range that crosses the end uses a wrap." },
  ],
};
