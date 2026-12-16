// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix count: a prefix works when its ones and zeros differ by at most one.

const SIMILAR = [
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'a rearrangement is possible when counts are balanced' },
  { number: 1221, title: 'Split a String in Balanced Strings', relation: 'similar_to', pattern: 'running balance of two symbols' },
];

const CODE = `def count_alternating_prefixes(s):
    ones = zeros = 0
    count = 0
    for ch in s:
        if ch == "1":
            ones += 1
        else:
            zeros += 1
        if abs(ones - zeros) <= 1:
            count += 1
    return count
`;

export const template = {
  category: 'Strings',
  pattern: 'Balanced prefix counts',
  templateName: 'balance-prefix-count',
  title: 'Count prefixes that can be rearranged to alternate',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Change the allowed difference between the two counts.' },
    { name: 'Symbols', text: 'Count other symbols the same way.' },
    { name: 'Nonempty', text: 'Count only prefixes longer than zero, as the task asks.' },
  ],
  patterns: [
    { name: 'Running counts', text: 'Two counters track the balance as the prefix grows.' },
    { name: 'Balance test', text: 'A rearrangement into alternating bits needs counts within one.' },
    { name: 'Single pass', text: 'One scan answers every prefix.' },
  ],
};
