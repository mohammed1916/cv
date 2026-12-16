// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Swap trick for collisions.
import { python } from './algorithm';

const SIMILAR = [
  { number: 735, title: "Asteroid Collision", relation: 'similar_to', pattern: "collisions between movers" },
  { number: 2211, title: "Count Collisions on a Road", relation: 'similar_to', pattern: "collisions between movers" },
];

export const template = {
  category: "Brainteaser",
  pattern: "Swap trick for collisions",
  templateName: "pass-through-trick",
  title: "Last Moment Before All Ants Fall Out of a Plank",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "First to fall", text: "Use the minimum distance instead of the maximum." },
    { name: "Count falls", text: "Count the ants that leave through each end." },
  ],
  patterns: [
    { name: "Collisions are ignorable", text: "Treat two bouncing ants as passing through each other." },
    { name: "Max of maxes", text: "Take the larger of the two direction maxima." },
  ],
};
