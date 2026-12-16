// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "from collections import Counter\n\ndef last_round_string(s):\n    counts = Counter(s)\n    top = max(counts.values())\n    last = {}\n    for i, ch in enumerate(s):\n        last[ch] = i\n    return ''.join(ch for i, ch in enumerate(s) if counts[ch] == top and last[ch] == i)\n";

export const template = {
  category: "Hash Table",
  pattern: "Hash Table + String",
  templateName: "apply-operations-to-make-string-empty",
  title: "Apply Operations to Make String Empty",
  similarProblems: [
    { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'group letters by how often they appear' },
    { number: 1941, title: 'Check if All Characters Have Equal Number of Occurrences', relation: 'similar_to', pattern: 'compare each letter count with the others' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Report every top letter', text: 'If several letters tie for the highest count, the string keeps all their last copies.' },
    { name: 'Different removal order', text: 'Removing from the right changes which copy survives, so use first occurrences instead.' },
  ],
  patterns: [
    { name: 'Count first', text: 'The number of rounds equals the largest letter count.' },
    { name: 'Last copies', text: 'Only the final copy of each top-count letter remains, kept in original order.' },
  ],
};
