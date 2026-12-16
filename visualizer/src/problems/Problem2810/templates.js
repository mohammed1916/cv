// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a string simulation: an "i" reverses the text typed so far, other characters are appended.

const SIMILAR = [
  { number: 844, title: 'Backspace String Compare', relation: 'similar_to', pattern: 'simulate typing and deletion on a string' },
  { number: 1544, title: 'Make The String Great', relation: 'similar_to', pattern: 'process characters in order and update a result' },
];

const CODE = `def faulty_keyboard(s):
    result = []
    for ch in s:
        if ch == "i":
            result.reverse()          # the faulty key reverses what has been typed so far
        else:
            result.append(ch)
    return "".join(result)
`;

export const template = {
  category: 'Strings',
  pattern: 'Simulate typing',
  templateName: 'simulate-typing-reverse',
  title: 'Faulty keyboard',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Special key', text: 'Change which key triggers the special action.' },
    { name: 'Action', text: 'Change the action, such as deleting or doubling the last character.' },
  ],
  patterns: [
    { name: 'Simulate in order', text: 'Process each key as it is typed.' },
    { name: 'Mutable buffer', text: 'Use a list as the buffer so updates are cheap.' },
  ],
};
