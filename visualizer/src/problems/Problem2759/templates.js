// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def parse_json(text):\n    depth = 0\n    for ch in text:\n        if ch in \"{[\":\n            depth += 1\n        elif ch in \"}]\":\n            depth -= 1\n    return json.loads(text)";

export const template = {
  category: "JSON",
  pattern: "JSON + Parsing",
  templateName: "convert-json-string-to-object",
  title: "Convert JSON String to Object",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "teaching model: track bracket depth while reading the text left to right, then build the value from the parsed JSON." }],
};
