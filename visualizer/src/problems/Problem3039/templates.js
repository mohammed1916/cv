// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import Counter\n\ndef last_round_string(s):\n    counts = Counter(s)\n    top = max(counts.values())\n    last = {}\n    for i, ch in enumerate(s):\n        last[ch] = i\n    return ''.join(ch for i, ch in enumerate(s) if counts[ch] == top and last[ch] == i)\n";

export const template = {
  category: "Hash Table",
  pattern: "Hash Table + String",
  templateName: "apply-operations-to-make-string-empty",
  title: "Apply Operations to Make String Empty",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Only the last copy of each letter with the largest count survives until the final round, so the answer keeps those positions in order." }],
};
