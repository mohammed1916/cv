// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy count of ones: each one moves past the zeros to its right, so sum the zeros seen before each one.

export const template = {
  category: 'Greedy',
  pattern: 'Count moves by running totals',
  templateName: 'running-zero-count',
  title: 'Maximum operations to move ones to the end',
  similarProblems: [
    { number: 283, title: 'Move Zeroes', relation: 'similar_to', pattern: 'a write pointer keeps the order of the other values' },
    { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'track the count of a symbol in the current window' },
  ],
  code: `def max_operations(s):
    ops = 0
    zeros_before = 0
    for ch in s:
        if ch == "0":
            zeros_before += 1
        else:
            # this one can jump over every zero to its left
            ops += zeros_before
    return ops
`,
  commonChanges: [
    { name: 'Target side', text: 'Change the target position; the running count of blockers stays the same.' },
    { name: 'Blocker symbol', text: 'Swap which character counts as a blocker; the pass is unchanged.' },
  ],
  patterns: [
    { name: 'Running total', text: 'Each move is paid for by the blockers already passed.' },
  ],
};
