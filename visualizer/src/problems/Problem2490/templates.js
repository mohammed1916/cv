// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template compares the last letter of each word with the first letter of the next, and checks the wrap from last word to first.

const SIMILAR = [
  { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'read the boundary characters of words' },
  { number: 1704, title: 'Determine if String Halves Are Alike', relation: 'similar_to', pattern: 'compare characters at fixed positions' },
];

const CODE = `function isCircularSentence(sentence) {
  const words = sentence.split(' ')
  for (let i = 0; i < words.length; i++) {
    const current = words[i]
    const next = words[(i + 1) % words.length]
    if (current[current.length - 1] !== next[0]) return false
  }
  return true
}`;

export const template = {
  category: 'String',
  pattern: 'Check word boundaries around a cycle',
  templateName: 'boundary-letters-cycle',
  title: 'Circular sentence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wrap around', text: 'The last word is compared with the first word through the modulo step.' },
    { name: 'Single word', text: 'A single word is circular when its first and last letters match.' },
    { name: 'Case', text: 'Letters are compared as given; the constraints keep the input in one case.' },
  ],
  patterns: [
    { name: 'Boundary letters', text: 'Only the first and last letter of each word matter.' },
    { name: 'Cycle closure', text: 'The modulo index closes the loop back to the first word.' },
    { name: 'Early failure', text: 'One mismatched boundary is enough to reject the sentence.' },
  ],
};
