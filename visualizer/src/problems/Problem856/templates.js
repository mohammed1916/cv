// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack of running scores: a closing bracket combines the inner score into the outer one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack that pairs opening and closing brackets' },
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'counting unmatched brackets during a scan' },
  { number: 1249, title: 'Minimum Remove to Make Valid Parentheses', relation: 'similar_to', pattern: 'a scan that decides which brackets to keep' },
];

export const template = {
  category: 'Stack',
  pattern: 'Depth scoring with a running total',
  templateName: 'depth-score-stack',
  title: 'Score of parentheses',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Depth counter', text: 'Use a depth counter instead of a stack when only the score is needed.' },
    { name: 'Other pair values', text: 'Change the score of a pair; the depth rule stays the same.' },
    { name: 'Recursive form', text: 'Split the string at the top-level pairs and score each part.' },
  ],
  patterns: [
    { name: 'A pair at depth d is worth 2 to the power d', text: 'Each pair scores double for every level of nesting around it.' },
    { name: 'Push a zero on open', text: 'An opening bracket starts a new score for the inner group.' },
    { name: 'Close combines', text: 'A closing bracket adds the larger of the inner score times two and one.' },
  ],
};
