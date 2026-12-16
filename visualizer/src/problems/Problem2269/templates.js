// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template slides a window of k digits across the number, reads each as an integer, and counts windows that divide num without being 0.

const SIMILAR = [
  { number: 2032, title: 'Two Out of Three', relation: 'similar_to', pattern: 'check each candidate with a simple membership count' },
  { number: 728, title: 'Self Dividing Numbers', relation: 'similar_to', pattern: 'test each digit for divisibility' },
];

const CODE = `function kBeauty(num, k) {
  const digits = String(num)
  let beauty = 0
  for (let start = 0; start + k <= digits.length; start++) {
    const part = Number(digits.slice(start, start + k))
    if (part !== 0 && num % part === 0) beauty++
  }
  return beauty
}`;

export const template = {
  category: 'Math',
  pattern: 'Sliding digit window',
  templateName: 'digit-window-divides',
  title: 'Find the K-beauty of a number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'The window length is k; the loop runs over every start that fits.' },
    { name: 'Zero window', text: 'A window that reads as 0 is skipped, because division by zero is not allowed.' },
    { name: 'Leading zeros', text: 'Number() drops leading zeros inside a window, which matches reading the digits as a value.' },
  ],
  patterns: [
    { name: 'Substring as integer', text: 'Each window is one substring turned into a number and tested once.' },
    { name: 'Divides the original', text: 'The test is num modulo the window value, not the reverse.' },
    { name: 'Count the hits', text: 'The answer is the number of windows that pass the test.' },
  ],
};
