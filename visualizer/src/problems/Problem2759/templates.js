// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def parse_json(text):\n    depth = 0\n    for ch in text:\n        if ch in \"{[\":\n            depth += 1\n        elif ch in \"}]\":\n            depth -= 1\n    return json.loads(text)";

export const template = {
  category: "JSON",
  pattern: "JSON + Parsing",
  templateName: "convert-json-string-to-object",
  title: "Convert JSON String to Object",
  similarProblems: [
    { number: 385, title: 'Mini Parser', relation: 'similar_to', pattern: 'parse nested brackets from text into a nested value' },
    { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'track bracket depth with a stack while reading left to right' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Strict validation', text: 'Reject text with unbalanced brackets by failing when depth goes below zero or does not end at zero.' },
    { name: 'Hand-written parser', text: 'Replace the library call with a recursive reader for objects, arrays, strings and numbers.' },
  ],
  patterns: [{ name: 'Core idea', text: "teaching model: track bracket depth while reading the text left to right, then build the value from the parsed JSON." }],
};
