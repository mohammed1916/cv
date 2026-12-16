// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2200, title: "Find All K-Distant Indices in an Array", relation: "similar_to", pattern: "collect indices by a local rule" },
  { number: 2150, title: "Find All Lonely Numbers in the Array", relation: "similar_to", pattern: "test each item against its neighbours" },
];

export const template = {
  category: "Array",
  pattern: "Check the previous mountain",
  templateName: "previous-height-check",
  title: "Find Indices of Stable Mountains",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Next neighbour", text: "Check the next height instead of the previous one." },
    { name: "Threshold test", text: "Change the comparison, such as at or above the threshold." },
    { name: "Both neighbours", text: "Require both neighbours to pass." },
  ],
  patterns: [
    { name: "Left neighbour", text: "A mountain is stable when the mountain before it is above the threshold." },
    { name: "Skip the first", text: "Start from index one, since the first mountain has no previous one." },
  ],
};
