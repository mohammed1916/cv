// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: longest press with ties. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of values" },
  { number: 1995, title: "Count Special Quadruplets", relation: "similar_to", pattern: "scan with a tie rule" },
];

const CODE = "def buttonWithLongestTime(events):\n    best_index = -1\n    best_time = -1\n    previous = 0\n    for index, press in events:\n        duration = press - previous\n        previous = press\n        if duration > best_time or (duration == best_time and index < best_index):\n            best_index = index\n            best_time = duration\n    return best_index\n";

export const template = {
  category: "Array",
  pattern: "Longest press with ties",
  templateName: "longest-press-ties",
  title: "Button with Longest Push Time",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Press time", text: "Each button press lasts a time until the next press." },
    { name: "Longest", text: "The button with the longest press wins." },
    { name: "Tie", text: "Ties go to the smaller button value." },
  ],
  patterns: [
    { name: "Track the previous time", text: "Keep the last event time." },
    { name: "Compare durations", text: "Keep the best duration with its label." },
  ],
};
