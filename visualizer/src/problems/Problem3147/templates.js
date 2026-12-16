// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Fill from the right",
  templateName: "taking-maximum-energy-from-the-mystic-dungeon",
  title: "Taking Maximum Energy From the Mystic Dungeon",
  similarProblems: [
    { number: 1696, title: 'Jump Game VI', relation: 'similar_to', pattern: 'DP with a fixed jump distance' },
    { number: 1306, title: 'Jump Game III', relation: 'similar_to', pattern: 'jump forward by a fixed step' },
  ],
  code: python,
  commonChanges: [
    { name: 'Several jumps', text: 'If more than one jump length is allowed, take the best over all of them.' },
    { name: 'Negative energy', text: 'If energy can be negative, the best run may stop before the end.' },
  ],
  patterns: [
    { name: 'From the right', text: 'dp[i] = energy[i] + dp[i + k].' },
    { name: 'Take the max', text: 'The answer is the largest value over all start positions.' },
  ],
};
