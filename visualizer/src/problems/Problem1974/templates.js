// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Move to each next letter by the shorter way round, then add one press.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1266, title: "Minimum Time Visiting All Points", relation: 'similar_to', pattern: "sums of moves between points" },
  { number: 2515, title: "Shortest Distance to Target String in a Circular Array", relation: 'similar_to', pattern: "distance around a circle" },
];

export const template = {
  category: "Simulation",
  pattern: "Shortest way round a circle",
  templateName: "circular-distance",
  title: "Time on a circular typewriter",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bigger alphabet", text: "Change the size of the circle." },
    { name: "One direction", text: "Allow only clockwise movement." },
  ],
  patterns: [
    { name: "Min of two directions", text: "Take the smaller of the gap and its complement." },
    { name: "Add presses", text: "One extra second per letter." },
  ],
};
