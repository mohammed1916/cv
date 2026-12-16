// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a left-to-right string builder: each symbol edits the running text once.

const SIMILAR = [
  { number: 844, title: 'Backspace String Compare', relation: 'similar_to', pattern: 'a backspace symbol removes the last character as the scan goes' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack changed by each symbol in one pass' },
];

const CODE = `def process_string(s):
    text = []                            # the running result
    for ch in s:
        if ch.isalpha():
            text.append(ch)              # a letter is appended
        elif ch == "*":
            if text:
                text.pop()               # a star removes the last character
        elif ch == "#":
            text = text + text           # a hash doubles the current text
        # any other symbol leaves the text unchanged
    return "".join(text)
`;

export const template = {
  category: 'Strings',
  pattern: 'Left-to-right string editing',
  templateName: 'symbol-driven-builder',
  title: 'Process a string with special operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'New symbol', text: 'Add one branch for each new symbol and keep the scan unchanged.' },
    { name: 'Empty text', text: 'Guard removals so an empty result stays empty.' },
  ],
  patterns: [
    { name: 'One pass', text: 'Each symbol is applied in order, so the scan never revisits earlier characters.' },
    { name: 'List as buffer', text: 'A list gives cheap appends and removals at the end.' },
  ],
};
