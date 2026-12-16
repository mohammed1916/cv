// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: repeat until length. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 686, title: "Repeated String Match", relation: "similar_to", pattern: "repeat a string enough times to reach a target length" },
  { number: 459, title: "Repeated Substring Pattern", relation: "similar_to", pattern: "reason about a string built from repeated copies" },
];

const CODE = "def repeat_string(text, times):\n    result = \"\"\n    for _ in range(times):\n        result += text\n    return result\n";

export const template = {
  category: "String",
  pattern: "Repeat until length",
  templateName: "repeat-until-length",
  title: "Repeat String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Repeat", text: "The string repeats whole copies up to the target length." },
    { name: "Partial copy", text: "A final partial copy uses the start of the string." },
    { name: "Zero length", text: "A zero target gives an empty string." },
  ],
  patterns: [
    { name: "Build by copies", text: "Concatenate full copies first." },
    { name: "Slice the tail", text: "Take the remaining characters from the start." },
  ],
};
