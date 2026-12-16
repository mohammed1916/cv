// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a length table built forward, then a backward walk that finds one position without building the string.

const SIMILAR = [
  { number: 1545, title: 'Find Kth Bit in Nth Binary String', relation: 'similar_to', pattern: 'lengths of built strings locate a position, then walk back' },
  { number: 844, title: 'Backspace String Compare', relation: 'similar_to', pattern: 'process edits in reverse to find what survives' },
];

const CODE = `def kth_character(s, k):
    lengths = [0]                        # lengths[i]: length after the first i symbols
    for ch in s:
        prev = lengths[-1]
        if ch.isalpha():
            lengths.append(prev + 1)
        elif ch == "*":
            lengths.append(max(prev - 1, 0))
        elif ch == "#":
            lengths.append(prev * 2)
        else:
            lengths.append(prev)
    total = lengths[-1]
    if k >= total:
        return "."
    pos = k
    for i in range(len(s) - 1, -1, -1):  # walk back through the symbols
        ch = s[i]
        if ch == "#" and pos >= lengths[i]:
            pos -= lengths[i]
        elif ch.isalpha() and pos == lengths[i + 1] - 1:
            return ch
    return "."
`;

export const template = {
  category: 'Strings',
  pattern: 'Lengths forward, position backward',
  templateName: 'length-table-backtrack',
  title: 'Find the k-th character after special operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edit rules', text: 'Update the length rule for each symbol; the backward walk follows the same rule.' },
    { name: 'Out of range', text: 'Return a fallback character when the position is past the final length.' },
  ],
  patterns: [
    { name: 'Lengths only', text: 'Tracking lengths avoids building a string that may be huge.' },
    { name: 'Reverse the edits', text: 'Going backward, each symbol maps the position to an earlier one.' },
  ],
};
