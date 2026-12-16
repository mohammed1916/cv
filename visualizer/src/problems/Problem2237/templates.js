// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1109, title: "Corporate Flight Bookings", relation: 'similar_to', pattern: "range add then prefix sum" },
  { number: 370, title: "Range Addition", relation: 'similar_to', pattern: "difference array updates" },
  { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "events on a number line" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Difference array",
  templateName: "count-positions-on-street-with-required-brightness",
  title: "Count Positions on Street With Required Brightness",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "2D version", text: "Use a 2D difference array for grids." },
    { name: "Clamp", text: "Clamp each range to the street ends." },
  ],
  patterns: [
    { name: "Add at start", text: "Add one at the start and subtract after the end." },
    { name: "Prefix sum", text: "The running total is the brightness at each position." },
  ],
};
