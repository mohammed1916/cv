// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: region by region.
import { python } from './algorithm'

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "same region by region idea" },
  { number: 994, title: "Rotting Oranges", relation: 'similar_to', pattern: "same region by region idea" },
];

export const template = {
  category: "Simulation",
  pattern: "Region by region",
  templateName: "region-containment-sim",
  title: "Contain Virus",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Choice rule", text: "Pick by threat size, not region size." },
    { name: "Walls", text: "Count each infected to clean border once." },
  ],
  patterns: [
    { name: "Flood fill", text: "Find regions with a fill each day." },
    { name: "Mark contained", text: "Freeze the walled region so it stops spreading." },
  ],
};
