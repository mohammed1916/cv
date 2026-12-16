// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Chain walk.
import { python } from './algorithm';

const SIMILAR = [
  { number: 332, title: "Reconstruct Itinerary", relation: 'similar_to', pattern: "walk along an adjacency list" },
  { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "adjacency map" },
];

export const template = {
  category: "Graph",
  pattern: "Chain walk",
  templateName: 'problem1743-main',
  title: "Restore the Array From Adjacent Pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Start", text: "Pick the endpoint by degree one." },
    { name: "Walk", text: "Avoid the previous node." },
  ],
  patterns: [
    { name: "Degree one start", text: "Ends of the path." },
    { name: "Neighbour map", text: "Adjacency lists." },
  ],
};
