// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "walk a grid in spiral order" },
  { number: 59, title: "Spiral Matrix II", relation: 'similar_to', pattern: "fill a grid in spiral order" },
  { number: 2326, title: "Spiral Matrix IV", relation: 'similar_to', pattern: "spiral with a linked list source" },
];

export const template = {
  category: "Simulation",
  pattern: "Spiral walk",
  templateName: "spiral-matrix-iii",
  title: "Spiral Matrix III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start", text: "Start anywhere and walk outward, not inward." },
    { name: "Leg length", text: "Leg length grows by one after every two turns." },
  ],
  patterns: [
    { name: "Direction table", text: "Use a direction list east, south, west, north." },
    { name: "Bounds check", text: "Record a cell only when it is inside the grid." },
  ],
};
