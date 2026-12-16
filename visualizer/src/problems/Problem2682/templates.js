// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Simulate until a repeat',
  templateName: 'approach-simulate-until-a-repeat',
  title: 'Find the Losers of the Circular Game',
  similarProblems: [
    { number: 457, title: 'Circular Array Loop', relation: 'similar_to', pattern: 'move around a circle by computed steps until a position repeats' },
    { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'simulate steps around a circle of friends' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Step growth', text: 'If the step grows differently each turn, change how the multiplier turn * k advances.' },
    { name: 'Stop rule', text: 'Stop when someone has received the ball a different number of times, by changing the count test.' },
  ],
  patterns: [
    { name: 'Modular walk', text: 'The holder moves by turn * k and wraps with a remainder by n.' },
    { name: 'Stop on a repeat', text: 'The game ends the first time one friend receives the ball twice.' },
    { name: 'Losers are the unreached', text: 'Anyone with a zero count at the end is a loser; report them in increasing order.' },
  ],
};
