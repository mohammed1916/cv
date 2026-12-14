// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack-style simulation: process each string into its final text, where a marker removes the character before it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack holds the open items until a matching item removes them' },
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'a stack of kept characters removes pairs as they appear' },
  { number: 71, title: 'Simplify Path', relation: 'similar_to', pattern: 'a stack where a marker pops the last kept part' },
];

export const template = {
  category: 'Stack',
  pattern: 'Two-string backspace simulation',
  templateName: 'backspace-simulation',
  title: 'Backspace string compare',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Build both strings', text: 'Build each final text with a stack, then compare them; simpler, at O(n) extra space.' },
    { name: 'Compare from the end', text: 'Walk both strings from the end, skipping deleted characters, to use constant extra space.' },
    { name: 'Other markers', text: 'Replace the backspace test with any delete rule; the skip step is unchanged.' },
  ],
  patterns: [
    { name: 'Marker removes one', text: 'A backspace cancels the nearest character before it, so the count of pending markers decides what to skip.' },
    { name: 'Scan from the end', text: 'Reading backwards finds each surviving character before the markers that would remove it.' },
    { name: 'Compare survivors', text: 'Two strings are equal when their surviving characters match one by one.' },
  ],
};
