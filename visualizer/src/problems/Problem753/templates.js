// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: de bruijn path.
import { python } from './algorithm'

const SIMILAR = [
  { number: 332, title: "Reconstruct Itinerary", relation: 'similar_to', pattern: "same de bruijn path idea" },
  { number: 2097, title: "Valid Arrangement of Pairs", relation: 'similar_to', pattern: "same de bruijn path idea" },
];

export const template = {
  category: "Graph",
  pattern: "De Bruijn path",
  templateName: "de-bruijn-walk",
  title: "Cracking the Safe",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alphabet", text: "Change the digit range of each wheel." },
    { name: "Visited codes", text: "Track every code already covered." },
  ],
  patterns: [
    { name: "Eulerian walk", text: "Each code is an edge between overlapping prefixes." },
    { name: "Greedy digit", text: "Try the largest digit first to finish without dead ends." },
  ],
};
