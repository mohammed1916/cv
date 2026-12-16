// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: manhattan distance.
import { python } from './algorithm'

const SIMILAR = [
  { number: 1041, title: "Robot Bounded In Circle", relation: 'similar_to', pattern: "same manhattan distance idea" },
  { number: 657, title: "Robot Return to Origin", relation: 'similar_to', pattern: "same manhattan distance idea" },
];

export const template = {
  category: "Math",
  pattern: "Manhattan distance",
  templateName: "distance-race",
  title: "Escape The Ghosts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Distance", text: "Use Manhattan distance between points." },
    { name: "Tie", text: "A ghost arriving at the same time blocks you." },
  ],
  patterns: [
    { name: "Race to target", text: "Reaching it first is all that matters." },
    { name: "Strictly closer", text: "You must beat every ghost." },
  ],
};
