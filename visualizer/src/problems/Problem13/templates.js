// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the left-to-right scan with a one-symbol look-ahead: a smaller symbol before a larger one is subtracted, otherwise added.

const SIMILAR = [
  { number: 12, title: 'Integer to Roman', relation: 'similar_to', pattern: 'the same symbol table run in reverse, greedily taking the largest value that fits' },
];

const CODE = `def roman_to_int(s):
    values = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, ch in enumerate(s):
        value = values[ch]
        nxt = values[s[i + 1]] if i + 1 < len(s) else 0
        if value < nxt:
            total -= value
        else:
            total += value
    return total
`;

export const template = {
  category: 'Strings',
  pattern: 'Look-ahead scan over a symbol table',
  templateName: 'lookahead-symbol-sum',
  title: 'Roman to integer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Symbol table', text: 'Replace the map with the values of the symbols in the alphabet being read; the scan stays the same.' },
    { name: 'Look-ahead', text: 'Compare each value with the one after it. Use 0 past the end so the last symbol is always added.' },
    { name: 'Validation', text: 'Check the string against the allowed form before scanning if inputs may be malformed.' },
  ],
  patterns: [
    { name: 'Subtract on a smaller-before-larger pair', text: 'A smaller symbol directly before a larger one is a subtractive pair, so its value is subtracted instead of added.' },
    { name: 'One pass, one look-ahead', text: 'Each position needs only the next symbol, so a single left-to-right pass with no extra storage is enough.' },
    { name: 'Add by default', text: 'Every other symbol is added, which keeps the rule to one comparison per position.' },
  ],
};
