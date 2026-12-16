// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Gap since the last marker.
import { python } from './algorithm';

const SIMILAR = [
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "scanning runs of ones" },
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "tracking positions of zeros and ones" },
];

export const template = {
  category: "Array",
  pattern: "Gap since the last marker",
  templateName: "last-seen-gap",
  title: "Check If All 1's Are at Least Length K Places Away",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Minimum gap", text: "Return the smallest gap instead of a yes or no." },
    { name: "Different marker", text: "Track another value as the marker instead of a one." },
  ],
  patterns: [
    { name: "Last index", text: "Store only the previous marker position." },
    { name: "Early exit", text: "Stop at the first gap that is too small." },
  ],
};
