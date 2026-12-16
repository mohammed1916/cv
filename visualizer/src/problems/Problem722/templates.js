// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: comment state machine.
import { python } from './algorithm'

const SIMILAR = [
  { number: 394, title: "Decode String", relation: 'similar_to', pattern: "same comment state machine idea" },
  { number: 726, title: "Number of Atoms", relation: 'similar_to', pattern: "same comment state machine idea" },
];

export const template = {
  category: "String parsing",
  pattern: "Comment state machine",
  templateName: "comment-scanner",
  title: "Remove Comments",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Comment syntax", text: "Swap the marker characters to handle another language." },
    { name: "Line joining", text: "Hold the partial line while inside a block and flush it when the block closes." },
  ],
  patterns: [
    { name: "In-block flag", text: "One boolean switches between copying and skipping." },
    { name: "Look at two characters", text: "Markers are two characters long, so check the next one." },
  ],
};
