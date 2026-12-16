// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template records each shift as a +1 or -1 at its start and a cancel just past its end, then prefix-sums the net shift per position.

const SIMILAR = [
  { number: 370, title: 'Range Addition', relation: 'similar_to', pattern: 'difference array for range updates' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'difference array with a running sum' },
];

const CODE = `function shiftingLetters(s, shifts) {
  const n = s.length
  const diff = Array(n + 1).fill(0)
  for (const [start, end, direction] of shifts) {
    const delta = direction === 1 ? 1 : -1
    diff[start] += delta
    diff[end + 1] -= delta
  }
  let net = 0
  const out = []
  for (let i = 0; i < n; i++) {
    net += diff[i]
    const code = ((s.charCodeAt(i) - 97 + net) % 26 + 26) % 26
    out.push(String.fromCharCode(97 + code))
  }
  return out.join('')
}`;

export const template = {
  category: 'String',
  pattern: 'Difference array for range updates',
  templateName: 'difference-array-shifts',
  title: 'Shifting letters II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'A direction of 1 adds one and 0 subtracts one; the sign is stored in the difference array.' },
    { name: 'Wraparound', text: 'Letters wrap around the alphabet, so the shift is taken modulo 26.' },
    { name: 'End of string', text: 'The cancel point at end plus one may be past the last index; the array has room for it.' },
  ],
  patterns: [
    { name: 'Start and cancel', text: 'Each shift adds at its start and removes just after its end.' },
    { name: 'Running sum', text: 'A prefix sum gives the total shift at every position in one pass.' },
    { name: 'Apply once', text: 'The net shift is applied to each letter a single time.' },
  ],
};
