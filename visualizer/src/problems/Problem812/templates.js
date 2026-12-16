// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 976, title: "Largest Perimeter Triangle", relation: 'similar_to', pattern: "choose three items for the best triangle" },
  { number: 593, title: "Valid Square", relation: 'similar_to', pattern: "check points with geometry" },
  { number: 223, title: "Rectangle Area", relation: 'similar_to', pattern: "compute areas of shapes from coordinates" },
];

export const template = {
  category: "Geometry",
  pattern: "Brute-force triples",
  templateName: "largest-triangle-area",
  title: "Largest Triangle Area",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Area formula", text: "Use shoelace or cross product, halved." },
    { name: "Objective", text: "Swap max for min area, or count triples that qualify." },
  ],
  patterns: [
    { name: "Triple loop", text: "With few points, check every triple." },
    { name: "Cross product", text: "The absolute cross product gives twice the area without division." },
  ],
};
