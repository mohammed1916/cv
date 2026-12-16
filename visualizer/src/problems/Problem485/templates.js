// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array scan",
  pattern: "Running streak counter",
  templateName: "running-streak-counter",
  title: "Max Consecutive Ones",
  similarProblems: [
    { number: 487, title: "Max Consecutive Ones II", relation: 'similar_to', pattern: "running streak counter" },
    { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "running streak counter" },
    { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "running streak counter" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed flips", text: "Allow k zero flips by keeping a window with at most k zeros." },
    { name: "Other value", text: "Count a different value by changing the equality test." },
  ],
  patterns: [
    { name: "Reset on break", text: "A zero ends the streak, so set the counter back to zero." },
    { name: "Track the best", text: "Update the maximum on every step so a trailing run is not missed." },
  ],
};
