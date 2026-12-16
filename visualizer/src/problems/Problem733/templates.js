// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: connected region fill.
import { python } from './algorithm'

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "same connected region fill idea" },
  { number: 695, title: "Max Area of Island", relation: 'similar_to', pattern: "same connected region fill idea" },
];

export const template = {
  category: "Graph search",
  pattern: "Connected region fill",
  templateName: "grid-flood-fill",
  title: "Flood Fill",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Connectivity", text: "Use four neighbours or eight neighbours." },
    { name: "Search style", text: "A queue or a stack both reach the region." },
  ],
  patterns: [
    { name: "Visited by colour", text: "Painting a cell marks it visited." },
    { name: "Bounds check", text: "Skip neighbours outside the grid." },
  ],
};
