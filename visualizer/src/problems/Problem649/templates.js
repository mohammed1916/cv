// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two queues of seat numbers.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'removes players from a circle in turn' },
  { number: 1700, title: 'Number of Students Unable to Eat Lunch', relation: 'similar_to', pattern: 'simulates a queue with a fixed rule' },
  { number: 950, title: 'Reveal Cards In Increasing Order', relation: 'similar_to', pattern: 'uses a queue to model turns' },
];

export const template = {
  category: 'Queue',
  pattern: 'Two queues of seat numbers',
  templateName: 'two-queue-ban-race',
  title: 'Dota2 Senate',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More parties', text: 'Add a queue per party and a rule for who is banned.' },
    { name: 'Counts only', text: 'Use counts and a stack when only the winner is needed.' },
  ],
  patterns: [
    { name: 'Earlier turn wins', text: 'The senator with the smaller seat number acts first and bans the other.' },
    { name: 'Rejoin later', text: 'A survivor returns with its seat number plus n.' },
  ],
};
