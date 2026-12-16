// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Canonical rotations",
  templateName: "minimum-number-of-string-groups-through-transformations",
  title: "Minimum Number of String Groups Through Transformations",
  similarProblems: [
    { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "group strings by a canonical key" },
    { number: 796, title: "Rotate String", relation: "similar_to", pattern: "compare strings up to rotation" },
  ],
  code: python,
  commonChanges: [
    { name: "Different split", text: "Here letters at even and odd positions rotate separately. A different split rule changes only how the two parts are built." },
    { name: "Simpler key", text: "If any rotation of the whole word is allowed, use a single minimum rotation as the key." },
    { name: "Sorting key", text: "If the operation allowed any reordering, sort the letters for the key." },
  ],
  patterns: [
    { name: "Canonical rotation", text: "Reduce each part to its smallest rotation so equal groups give the same key." },
    { name: "Two-pointer minimum rotation", text: "Compare two candidate starts and skip the loser, which finds the smallest rotation in linear time." },
    { name: "Empty part", text: "A word of length one has an empty odd part; use rotation 0 for it." },
  ],
};
